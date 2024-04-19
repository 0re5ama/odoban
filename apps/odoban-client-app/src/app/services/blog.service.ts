import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { FetchPostCategoryResponseModel, Post } from '../model/blog.model';
import { APIConstants } from '../constants/api.const';
import { ListResponseModel } from '../model/response.model';

@Injectable({
  providedIn: 'root',
})
export class BlogService {
  constructor(private http: HttpClient) {}

  fetchPostCategories() {
    return this.http.get<FetchPostCategoryResponseModel>(
      APIConstants.fetchPostCategoriesUrl
    );
  }

  fetchPosts() {
    return this.http.get<ListResponseModel<Post>>(APIConstants.fetchPostsUrl);
  }
}
