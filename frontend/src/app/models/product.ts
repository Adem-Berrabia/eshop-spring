// src/app/models/product.ts
export interface Category {
  id: number;
  name: string;
  description: string;
}

export interface Product {
  id?: number;
  name: string;
  description: string;
  price: number;
  quantity: number;
  imageUrl: string;
  category?: Category;
}
