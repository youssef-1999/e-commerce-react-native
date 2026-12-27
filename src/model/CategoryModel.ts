import { ListResponse } from './CommonModel'

export type { Metadata } from './CommonModel'

// Categories and brands share the exact same shape
export interface Category {
  _id: string
  name: string
  slug: string
  image: string
  createdAt?: string
  updatedAt?: string
}

export type Brand = Category

export type CategoryResponse = ListResponse<Category>
export type BrandResponse = ListResponse<Brand>
