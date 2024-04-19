import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { APIConstants } from '../constants/api.const';
import { FetchCategoryPageResponseModel } from '../model/category-page.model';

@Injectable({
  providedIn: 'root',
})
export class CategoryPageService {
  constructor(private http: HttpClient) {}

  fetchCategoryPage() {
    const params = new HttpParams()
      .set('populate[productSlider][populate]', '*')
      .set('populate[headerBannerImage]', '*')
    return this.http.get<FetchCategoryPageResponseModel>(
      APIConstants.fetchMainCategoriesPageUrl, {params}
    );
  }
}
