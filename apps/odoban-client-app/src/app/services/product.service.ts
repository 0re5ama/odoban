import { Injectable } from '@angular/core';
import { ProductModel } from '../shared/models/product.model';
import { ProductReviewModel } from '../shared/models/product-review-model';
import { HttpClient, HttpParams } from '@angular/common/http';
import { APIConstants } from '../constants/api.const';
import {
  FetchProductResponseModel,
  Product,
  ProductResponseModel,
} from '../model/product.model';
import { Observable, map, tap } from 'rxjs';
import {
  FetchReviewResponseModel,
  Review,
  ReviewResponseModel,
} from '../model/review.model';

@Injectable({
  providedIn: 'root',
})
export class ProductService {
  constructor(private http: HttpClient) {}

  getProductById(id: number): Observable<Product | undefined> {
    const res = this.http
      .get<FetchProductResponseModel>(APIConstants.fetchProductsUrl)
      .pipe(
        map((res) => {
          const product =
            res.data.find((p) => p.id == id) || ({} as ProductResponseModel);
          product.attributes.productId = id;
          const options = product.attributes.availableOptions.data.map(
            (opt) => {
              let prod =
                res.data.find((p) => p.id == opt.id) ||
                ({} as ProductResponseModel);
              if (prod && prod.attributes) prod.attributes.productId = opt.id;
              return prod;
            }
          );
          product.attributes.availableOptions = { data: [product, ...options] };
          return product.attributes;
        })
      );

    return res;
  }

  getProductReviewById(id: number): Observable<Review[] | undefined> {
    const res = this.http
      .get<FetchReviewResponseModel>(APIConstants.fetchReviewsUrl)
      .pipe(
        map((res) => {
          const reviews =
            res.data.filter((p) => p.attributes.product.data.id == id) ||
            ({} as ReviewResponseModel);
          console.log('rererererere', reviews, res.data);
          return reviews.map((rev) => rev.attributes);
        })
      );
    return res;
  }

  fetchProductById() {
    return this.http.get<FetchProductResponseModel>(
      APIConstants.fetchProductsUrl
    );
  }

  fetchProducts() {
    const params = new HttpParams().set('populate', '*');
    return this.http.get<FetchProductResponseModel>(
      APIConstants.fetchProductsUrl,
      { params }
    );
  }
}
