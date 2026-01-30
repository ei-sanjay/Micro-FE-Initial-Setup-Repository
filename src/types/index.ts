// Common types used across the application

export interface ApiResponse<T> {
  data: T;
  meta: {
    code: number;
  };
}

export type PaginatedResponse<T, ItemsKey extends string = 'items'> = {
  [K in ItemsKey]: T[];
} & {
  pageNumber: number;
  pageSize: number;
  last: boolean;
  first: boolean;
  totalElements: number;
  totalPages: number;
};

export type SortState = {
  id: string;
  desc: boolean;
} | null;
