export type ProductType = {
  id: string;
  name: string;
  price: number;
  description: string;
  imageUrl: string;
  stock: number;
};

export interface Pagination<T> {
  content: T[];
  totalProducts: number;
  page: number;
  totalPages: number;
}

export interface GetAllProductsParams {
  q?: string; 
  sort?: string;
  order?: 'asc' | 'desc';
  page?: number;
  limit?: number;
  inStock?: boolean;
}