# Image handover

| Placement      | Recommended source         | Composition                                           |
| -------------- | -------------------------- | ----------------------------------------------------- |
| Hero           | 1800 × 1440                | Isolated dish, 5:4, transparent background            |
| Featured dish  | 1000 × 1000                | Entire dish visible, centred                          |
| Menu item      | 640 × 640                  | Simple close-up, optional                             |
| Paozza         | 1400 × 1400                | Actual signature product only                         |
| Outlet gallery | 1600 × 1200 or 1200 × 1600 | Exterior, interior, preparation, signage or packaging |
| Franchise      | 1600 × 1000                | Confirmed outlet or team with permission              |
| Social sharing | 1200 × 630                 | JPEG with logo and primary subject away from edges    |

Keep masters outside the public directory. Use compressed sRGB WebP or AVIF derivatives under `public/images/`. Preserve alpha on isolated dishes. Test at phone size and double pixel density. Keep layout dimensions and meaningful alt text accurate. Obtain permission for identifiable people and commercial use before publishing.

Hero AVIF derivatives use widths 520, 750 and 1250. The OG featured card uses a separate 520px WebP. Replace all sizes together. For real food photos update alt text and remove illustration labels only where appropriate. Set each gallery entry's image path relative to public, alt, width and height in `src/data/gallery.ts`. Leave the array empty to hide the gallery.

The social preview is rebuilt by `npm run assets`. Update its composition in `scripts/brand.mjs` if changing the source logo or food artwork.
