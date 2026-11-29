export interface ICategory {
  id: number
  userId: string
  name: string
  color: string
  createdAt?: string
}

export interface ICreateCategory {
  readonly userId?: string;
  readonly name: string;
  readonly color: string;
}

