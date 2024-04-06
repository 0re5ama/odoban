import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { APIConstants } from '../constants/api.const';
import { FetchWhereSoldResponseModel } from '../model/where-sold.model';

@Injectable({
  providedIn: 'root',
})
export class WhereSoldService {
  constructor(private http: HttpClient) {}

  fetchWhereSold() {
    return this.http.get<FetchWhereSoldResponseModel>(
      APIConstants.fetchWhereSoldsUrl
    );
  }
}
