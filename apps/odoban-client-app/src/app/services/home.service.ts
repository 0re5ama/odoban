import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { APIConstants } from '../constants/api.const';
import { FetchHomeResponseModel } from '../model/home.model';

@Injectable({
  providedIn: 'root',
})
export class HomeService {
  constructor(private http: HttpClient) {}

  fetchHome() {
    return this.http.get<FetchHomeResponseModel>(APIConstants.fetchHomePageUrl);
  }
}
