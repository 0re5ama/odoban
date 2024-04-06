import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { APIConstants } from '../constants/api.const';
import { FetchProductHomePageResponseModel } from '../model/product-home-page.model';

@Injectable({
  providedIn: 'root',
})
export class ProductHomePageService {
  constructor(private http: HttpClient) {}

  fetchProductHomePage() {
    return this.http.get<FetchProductHomePageResponseModel>(
      APIConstants.fetchProductsLandingPageUrl
    );
  }
}
