export interface Metadata {
  currentPage: number
  numberOfPages: number
  limit: number
  nextPage?: number
  prevPage?: number
}

// Every list endpoint (categories, brands, products) returns this same envelope
export interface ListResponse<T> {
  results: number
  metadata: Metadata
  data: T[]
}
