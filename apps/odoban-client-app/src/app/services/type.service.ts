import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import {FetchTypesResponseModel} from '../model/type.model';
import {APIConstants} from '../constants/api.const';

@Injectable({
  providedIn: 'root',
})
export class TypeService {
  constructor(private http: HttpClient) {}

  fetchTypes() {
    const params = new HttpParams().set('populate[products][populate]', 'productImage');
    return this.http.get<FetchTypesResponseModel>(
      APIConstants.fetchTypesUrl, {params}
    );
  }
}
