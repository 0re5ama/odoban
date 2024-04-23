import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { APIConstants } from '../constants/api.const';
import { FetchProductPageResponseModel } from '../model/product-page.model';

@Injectable({
  providedIn: 'root',
})
export class ProductPageService {
  constructor(private http: HttpClient) {}

  fetchProductPage() {
    const params = new HttpParams()
      .set('populate[productSlider][populate]', '*')
      .set('populate[headerBannerImage]', '*');
    return this.http.get<FetchProductPageResponseModel>(
      APIConstants.fetchProductPageUrl,
      { params }
    );
  }
}
