import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { APIConstants } from '../constants/api.const';
import { FetchOdoBanditResponseModel } from '../model/odobandit.model';

@Injectable({
  providedIn: 'root',
})
export class OdoBanditService {
  constructor(private http: HttpClient) {}

  fetchOdoBandit() {
    const params = new HttpParams().set('populate', '*');
    return this.http.get<FetchOdoBanditResponseModel>(
      APIConstants.fetchFanPageUrl, {params}
    );
  }
}
