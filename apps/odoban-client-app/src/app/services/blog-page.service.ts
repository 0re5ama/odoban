import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { APIConstants } from '../constants/api.const';
import { FetchBlogPageResponseModel } from '../model/blog-page.model';

@Injectable({
  providedIn: 'root',
})
export class BlogPageService {
  constructor(private http: HttpClient) {}

  fetchBlogPage() {
    const params = new HttpParams().set('populate', '*');
    return this.http.get<FetchBlogPageResponseModel>(
      APIConstants.fetchBlogPageUrl, {params}
    );
  }
}
