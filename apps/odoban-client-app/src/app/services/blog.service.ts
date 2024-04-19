import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { FetchPostCategoryResponseModel, Post } from '../model/blog.model';
import { APIConstants } from '../constants/api.const';
import { ListResponseModel } from '../model/response.model';

@Injectable({
  providedIn: 'root',
})
export class BlogService {
  constructor(private http: HttpClient) {}

  fetchPostCategories() {
    const params = new HttpParams().set('populate[posts][populate]', 'coverImage');
    return this.http.get<FetchPostCategoryResponseModel>(
      APIConstants.fetchPostCategoriesUrl, {params}
    );
  }

  fetchPosts() {
    const params = new HttpParams().set('populate', '*');
    return this.http.get<ListResponseModel<Post>>(APIConstants.fetchPostsUrl, {params});
  }
}
