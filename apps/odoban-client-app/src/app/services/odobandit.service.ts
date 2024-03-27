import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { APIConstants } from '../constants/api.const';
import { FetchOdoBanditResponseModel } from '../model/odobandit.model';

@Injectable({
  providedIn: 'root',
})
export class OdoBanditService {
  constructor(private http: HttpClient) {}

  fetchOdoBandit() {
    return this.http.get<FetchOdoBanditResponseModel>(
      APIConstants.fetchFanPageUrl
    );
  }
}
