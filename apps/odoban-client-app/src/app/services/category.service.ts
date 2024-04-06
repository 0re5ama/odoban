import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { FetchCategoriesResponseModel } from '../model/category.model';
import { APIConstants } from '../constants/api.const';

@Injectable({
  providedIn: 'root',
})
export class CategoryService {
  constructor(private http: HttpClient) {}

  fetchCategories() {
    return this.http.get<FetchCategoriesResponseModel>(
      APIConstants.fetchMainCategoriesUrl
    );
  }
}
