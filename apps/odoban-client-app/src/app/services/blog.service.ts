import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { FetchPostCategoryResponseModel } from '../model/blog.model';
import { APIConstants } from '../constants/api.const';

@Injectable({
  providedIn: 'root',
})
export class BlogService {
  constructor(private http: HttpClient) {}

  fetchBlogs() {
    return this.http.get<FetchPostCategoryResponseModel>(
      APIConstants.fetchPostCategoriesUrl
    );
  }
}
