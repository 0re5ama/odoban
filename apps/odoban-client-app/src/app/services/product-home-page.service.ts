import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { APIConstants } from '../constants/api.const';
import { FetchProductHomePageResponseModel } from '../model/product-home-page.model';

@Injectable({
  providedIn: 'root',
})
export class ProductHomePageService {
  constructor(private http: HttpClient) {}

  fetchProductHomePage() {
    const params = new HttpParams()
      .set('populate[headerBannerImage]', '*')
      .set('populate[productSlider][populate]', '*')
      .set('populate[applicationsDetailImage][populate]', '')
      .set('populate[applicationsBannerImage][populate]', '')
      .set('populate[blog][populate]', 'postCategories');
    return this.http.get<FetchProductHomePageResponseModel>(
      APIConstants.fetchProductsLandingPageUrl, {params}
    );
  }
}
