import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { APIConstants } from '../constants/api.const';
import { FetchWhereToBuyResponseModel } from '../model/where-to-buy.model';

@Injectable({
  providedIn: 'root',
})
export class WhereToBuyService {
  constructor(private http: HttpClient) {}

  fetchWhereToBuy() {
    const params = new HttpParams().set('populate', '*');
    return this.http.get<FetchWhereToBuyResponseModel>(
      APIConstants.fetchWhereSoldPageUrl, {params}
    );
  }
}
