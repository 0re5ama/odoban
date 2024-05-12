import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { FetchCategoriesResponseModel } from '../model/category.model';
import { APIConstants } from '../constants/api.const';

@Injectable({
  providedIn: 'root',
})
export class CategoryService {
  constructor(private http: HttpClient) {}

  fetchCategories() {
    const params = new HttpParams()
      .set('populate[categoryImage]', '*')
      .set('populate[products][populate]', 'productImage')
      .set('populate[products][availableOptions][populate]', '*')
      .set('populate[products][populate]', 'applications')

    return this.http.get<FetchCategoriesResponseModel>(
      APIConstants.fetchMainCategoriesUrl, {params}
    );
  }
}
