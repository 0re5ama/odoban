import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { APIConstants } from '../constants/api.const';
import { FetchHeaderResponseModel } from '../model/header.model';

@Injectable({
  providedIn: 'root',
})
export class HeaderService {
  constructor(private http: HttpClient) {}

  fetchHeader() {
    return this.http.get<FetchHeaderResponseModel>(APIConstants.fetchHeaderUrl);
  }
}
