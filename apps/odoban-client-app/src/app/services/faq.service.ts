import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { APIConstants } from '../constants/api.const';
import { FetchFAQResponseModel } from '../model/faq.model';

@Injectable({
  providedIn: 'root',
})
export class FAQService {
  constructor(private http: HttpClient) {}

  fetchFAQ() {
    return this.http.get<FetchFAQResponseModel>(APIConstants.fetchFAQPageUrl);
  }
}
