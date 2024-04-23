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
            res.data.find((p) => p.id === +id) || ({} as ProductResponseModel);
          const options = product.attributes.availableOptions.data.map(
            (opt) =>
              res.data.find((p) => p.id === opt.id) ||
              ({} as ProductResponseModel)
          );
          product.attributes.availableOptions = { data: options };
          console.log('ppppppp', product);
          return product.attributes;
        })
      );

    return res;
  }

  getProductReviewById(id: number): ProductReviewModel[] | undefined {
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
      APIConstants.fetchProductsUrl,
      { params }
    );
  }
}
