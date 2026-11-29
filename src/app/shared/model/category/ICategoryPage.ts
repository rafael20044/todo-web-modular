import { ICategory } from "./ICategory"

export interface ICategoryPage {
  totalPages: number
  totalElements: number
  size: number
  content: ICategory[]
  number: number
  sort: Sort
  pageable: Pageable
  numberOfElements: number
  first: boolean
  last: boolean
  empty: boolean
}


export interface Sort {
  empty: boolean
  sorted: boolean
  unsorted: boolean
}

export interface Pageable {
  offset: number
  paged: boolean
  pageNumber: number
  pageSize: number
  sort: Sort2
  unpaged: boolean
}

export interface Sort2 {
  empty: boolean
  sorted: boolean
  unsorted: boolean
}
