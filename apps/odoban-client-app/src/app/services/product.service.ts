import { Injectable } from '@angular/core';
import { ProductModel } from '../shared/models/product.model';
import { ProductReviewModel } from '../shared/models/product-review-model';
import { HttpClient, HttpParams } from '@angular/common/http';
import { APIConstants } from '../constants/api.const';
import { FetchProductResponseModel } from '../model/product.model';

@Injectable({
  providedIn: 'root',
})
export class ProductService {
  constructor(private http: HttpClient) {}

  getProductById(id: string): ProductModel | undefined {
    // return this.products.find((product) => product.id === id);
    return undefined;
  }

  getProductReviewById(id: string): ProductReviewModel[] | undefined {
    // return this.reviews.filter((review) => review.productId === id);
    return undefined;
  }

  fetchProductById() {
    return this.http.get<FetchProductResponseModel>(
      APIConstants.fetchProductsUrl
    );
  }

  fetchProducts() {
    const params = new HttpParams().set('populate', '*');
    return this.http.get<FetchProductResponseModel>(
      APIConstants.fetchProductsUrl, {params}
    );
  }
}
