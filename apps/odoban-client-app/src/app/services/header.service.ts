import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { APIConstants } from '../constants/api.const';
import { FetchHeaderResponseModel } from '../model/header.model';

@Injectable({
  providedIn: 'root',
})
export class HeaderService {
  constructor(private http: HttpClient) {}

  fetchHeader() {
    const params = new HttpParams().set('populate[menuItems][populate][menuSubItems][populate]', '*');
    return this.http.get<FetchHeaderResponseModel>(APIConstants.fetchHeaderUrl, {params});
  }
}
