import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { APIConstants } from '../constants/api.const';
import { FetchFaqPageResponseModel } from '../model/faq-page.model';

@Injectable({
  providedIn: 'root',
})
export class FaqPageService {
  constructor(private http: HttpClient) {}

  fetchFaqPage() {
    const params = new HttpParams().set('populate', '*');
    return this.http.get<FetchFaqPageResponseModel>(APIConstants.fetchFAQPageUrl, {params});
  }
}
