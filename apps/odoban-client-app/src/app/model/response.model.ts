export interface ResponseModel<T> {
  data: T;
  meta: ResponseMetadata;
}

export interface ResponseMetadata {
  pagination: Pagination;
}

export interface Pagination {
  page: number;
  pageSize: number;
  pageCount: number;
  total: number;
}
