export interface Product {
  id: number;
  title: string;
  description: string;
  category: string;
  price: number;
  discountPercentage: number;
  rating: number;
  stock: number;
  tags: string[];
  brand: string;
  sku: string;
  weight: number;
  thumbnail: string;
  images: string[];
}

export interface ProductsResponse {
  products: Product[];
  total: number;
  skip: number;
  limit: number;
}

export interface AuthUser {
  id: number;
  username: string;
  email: string;
  firstName: string;
  lastName: string;
  gender: string;
  image: string;
  accessToken: string;
  refreshToken: string;
}

export interface ProductsQuery {
  limit: number;
  skip: number;
  sortBy?: string;
  order?: 'asc' | 'desc';
  q?: string;
}

export interface NewProduct {
  title: string;
  price: string;
  brand: string;
  sku: string;
}

export type SortField = 'title' | 'price' | 'rating' | '';
export type SortOrder = 'asc' | 'desc';
