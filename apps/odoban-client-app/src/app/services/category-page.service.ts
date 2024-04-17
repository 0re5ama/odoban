import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { APIConstants } from '../constants/api.const';
import { FetchCategoryPageResponseModel } from '../model/category-page.model';

@Injectable({
  providedIn: 'root',
})
export class CategoryPageService {
  constructor(private http: HttpClient) {}

  fetchCategoryPage() {
    return this.http.get<FetchCategoryPageResponseModel>(
      APIConstants.fetchMainCategoriesPageUrl
    );
  }
}
