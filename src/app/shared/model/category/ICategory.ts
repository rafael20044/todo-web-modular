export interface ICategory {
  readonly id: number;
  readonly userId: string;
  readonly name: string;
  readonly color: string;
  readonly createdAt?: string;
}

export interface ICreateCategory {
  readonly userId?: string;
  readonly name: string;
  readonly color: string;
}
