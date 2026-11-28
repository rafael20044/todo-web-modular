export interface IPageable {
  readonly pageNumber: number;
  readonly pageSize: number;
}

export interface IPage<T> {
  readonly content: readonly T[];
  readonly pageable: IPageable;
  readonly totalElements: number;
  readonly totalPages: number;
  readonly first: boolean;
  readonly last: boolean;
  readonly empty: boolean;
}
