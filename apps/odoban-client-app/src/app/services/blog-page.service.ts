import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { APIConstants } from '../constants/api.const';
import { FetchBlogPageResponseModel } from '../model/blog-page.model';

@Injectable({
  providedIn: 'root',
})
export class BlogPageService {
  constructor(private http: HttpClient) {}

  fetchBlogPage() {
    return this.http.get<FetchBlogPageResponseModel>(
      APIConstants.fetchBlogPageUrl
    );
  }
}
