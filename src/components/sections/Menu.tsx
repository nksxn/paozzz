import { useEffect, useState } from 'react'
import { Search, X, RotateCcw } from 'lucide-react'
import { categories, chinese, groups } from '../../data/categories'
import { menu, formatPrice } from '../../data/menu'
import type { Dish } from '../../types/menu'
import { DownloadMenu, Veg } from '../ui/Common'
function Listing({ dishes }: { dishes: Dish[] }) {
  return (
    <ul className="listing">
      {dishes.map((item) => (
        <li key={item.id}>
          <div>
            <Veg />
            <h4>{item.name}</h4>
            <span className="leader" />
            <strong className="price">{formatPrice(item)}</strong>
          </div>
          {item.isSignature && <b className="signature">Our signature</b>}
          {(item.description || item.servingSize) && (
            <p>
              {item.servingSize && item.servingSize + '. '}
              {item.description}
            </p>
          )}
          {item.notes && <small>{item.notes}</small>}
          {item.isAvailable === false && <small>Currently unavailable</small>}
        </li>
      ))}
    </ul>
  )
}
export function Menu() {
  const [filter, setFilter] = useState('all'),
    [search, setSearch] = useState('')
  const query = search.toLowerCase().trim()
  function choose(next: string) {
    setFilter(next)
    const section = document.getElementById('menu-browse')
    if (section && section.getBoundingClientRect().top < 0) section.scrollIntoView()
  }
  useEffect(() => {
    function jump() {
      const match = categories.find((cat) => '#menu-' + cat.id === location.hash)
      if (match) {
        setFilter(match.id)
        const selected = document.getElementById('filter-' + match.id)
        if (selected && selected.parentElement) {
          const parent = selected.parentElement
          parent.scrollLeft = selected.offsetLeft - parent.clientWidth / 2
          parent.scrollTop = selected.offsetTop - parent.clientHeight / 2
        }
        setSearch('')
        document.getElementById('menu')?.scrollIntoView()
      } else if (location.hash === '#menu') {
        setFilter('all')
        setSearch('')
      }
    }
    function repeat(e: MouseEvent) {
      const target = e.target instanceof Element && e.target.closest('a')
      if (target && target.hash && target.hash === location.hash) jump()
    }
    // Wait for display fonts to settle before measuring long jumps from a QR link.
    const initialHash = location.hash
    let mounted = true
    if (initialHash.startsWith('#menu')) {
      document.fonts.ready.then(() => {
        if (!mounted || location.hash !== initialHash) return
        jump()
        if (initialHash === '#menu') document.getElementById('menu')?.scrollIntoView()
      })
    }
    window.addEventListener('hashchange', jump)
    document.addEventListener('click', repeat)
    return () => {
      mounted = false
      window.removeEventListener('hashchange', jump)
      document.removeEventListener('click', repeat)
    }
  }, [])
  const results = categories
    .filter((c) => filter === 'all' || filter === c.id || filter === 'g' + c.parentCategory)
    .map((cat) => ({
      cat,
      items: menu.filter(
        (d) =>
          d.categoryId === cat.id &&
          [cat.name, d.name, d.description, chinese.find((s) => s.id === d.subcategoryId)?.name]
            .join(' ')
            .toLowerCase()
            .includes(query),
      ),
    }))
    .filter((r) => r.items.length)
  const count = results.reduce((sum, row) => sum + row.items.length, 0)
  function control(id: string, title: string) {
    return (
      <button
        type="button"
        key={id}
        id={id === 'all' ? undefined : 'filter-' + id}
        aria-pressed={filter === id}
        onClick={() => choose(id)}
      >
        {title}
      </button>
    )
  }
  return (
    <section id="menu" className="wrap block-pad">
      <div className="label">The full menu</div>
      <h2>What’s Your Craving?</h2>
      <p>
        From Mumbai street-food classics to cheesy bites, spicy favourites and refreshing sips —
        find your kind of Woww.
      </p>
      <div className="actions">
        <DownloadMenu view />
        <DownloadMenu />
      </div>
      <div id="menu-browse">
        <div className="search-row">
          <label className="search">
            <Search />
            <input
              type="search"
              aria-label="Search menu"
              placeholder="Search dishes or descriptions"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            {search && (
              <button aria-label="Clear search" onClick={() => setSearch('')}>
                <X />
              </button>
            )}
          </label>
          <button
            className="reset"
            onClick={() => {
              setSearch('')
              choose('all')
            }}
          >
            <RotateCcw />
            Reset filters
          </button>
        </div>
        <div className="quick" role="group" aria-label="Quick filters">
          {control('all', 'All dishes')}
          {groups.map((g, i) => control('g' + i, g))}
        </div>
        <div className="menu-grid">
          <div className="categories" role="group" aria-label="Categories">
            {control('all', 'All categories')}
            {categories.map((c) => control(c.id, c.name))}
          </div>
          <div className="results">
            <p role="status">
              {count} {count === 1 ? 'dish' : 'dishes'} {query && 'matching “' + search + '”'}
            </p>
            {!count && <h3>No dishes found. Try another search or reset filters.</h3>}
            {results.map(({ cat, items }) => (
              <div className="category" key={cat.id}>
                <h3>
                  {cat.name}
                  <span>{cat.servingSize || cat.subtitle}</span>
                </h3>
                {cat.id === 'chinese' ? (
                  chinese.map((sub) => {
                    const matched = items.filter((d) => d.subcategoryId === sub.id)
                    return matched.length ? (
                      <div key={sub.id}>
                        <h4 className="subhead">
                          {sub.name}
                          <span>{sub.subtitle}</span>
                        </h4>
                        <Listing dishes={matched} />
                      </div>
                    ) : null
                  })
                ) : (
                  <Listing dishes={items} />
                )}
                {cat.notes && <small>{cat.notes}</small>}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
