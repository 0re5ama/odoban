import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { APIConstants } from '../constants/api.const';
import { FetchFaqResponseModel } from '../model/faq.model';

@Injectable({
  providedIn: 'root',
})
export class FaqService {
  constructor(private http: HttpClient) {}

  fetchFaqs() {
    return this.http.get<FetchFaqResponseModel>(APIConstants.fetchFaqsUrl);
  }
}
