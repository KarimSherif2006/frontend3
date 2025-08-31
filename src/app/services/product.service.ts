import { Injectable } from '@angular/core';

export interface Product {
  name: string;
  price: number;
  description: string;
}

@Injectable({
  providedIn: 'root'
})
export class ProductService {
  private products: Product[] = [
    { name: 'Classic White T-Shirt', price: 29.99, description: 'A timeless classic for any wardrobe.' },
    { name: 'Ripped Jeans', price: 79.99, description: 'Stylish and comfortable for a casual look.' },
    { name: 'Leather Jacket', price: 199.99, description: 'A must-have for a cool and edgy style.' }
  ];

  getProducts(): Product[] {
    return this.products;
  }

  addProduct(product: Product): void {
    this.products.push(product);
  }
}
