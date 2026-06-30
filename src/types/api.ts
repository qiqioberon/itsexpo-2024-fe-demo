export interface PaginatedApiResponse<DataType> {
  status: boolean;
  message: string;
  data: DataType;
  meta: {
    page: number;
    max_page: number;
    per_page: number;
    count: number;
  };
}

export type ApiResponse<T> = {
  message: string;
  status: boolean;
  data: T;
};

export type ApiError = {
  error: string;
  status: boolean | number;
  message: string;
};

export type UninterceptedApiError = {
  code: number;
  status: boolean;
  message: string | Record<string, string[]>;
};
