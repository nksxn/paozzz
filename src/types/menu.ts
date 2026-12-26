export interface Category {
  id: string
  name: string
  subtitle: string
  servingSize: string
  sortOrder: number
  parentCategory: number
  notes: string
}
export interface MenuItem {
  id: string
  name: string
  categoryId: string
  subcategoryId?: string
  description?: string
  currency: 'INR'
  servingSize?: string
  dietaryType: 'vegetarian'
  image?: string
  imageAlt?: string
  isSignature: boolean
  isFeatured: boolean
  isAvailable?: boolean
  sortOrder: number
  sourcePage: number
  notes?: string
}
export type Dish = MenuItem &
  ({ priceType: 'fixed'; price: number } | { priceType: 'mrp'; price: null })
