import { ListResponse } from './CommonModel'
import { Brand, Category } from './CategoryModel'

export interface Subcategory {
  _id: string
  name: string
  slug: string
  category: string
}

export interface ProductModel {
  sold: number
  images: string[]
  subcategory: Subcategory[]
  ratingsQuantity: number
  _id: string
  title: string
  slug: string
  description: string
  quantity: number
  price: number
  imageCover: string
  category: Category
  brand: Brand
  ratingsAverage: number
  createdAt: string
  updatedAt: string
  id: string
  priceAfterDiscount?: number
  availableColors?: string[]
}

export type ProductResponse = ListResponse<ProductModel>
