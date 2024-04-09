import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import {FetchTypesResponseModel} from '../model/type.model';
import {APIConstants} from '../constants/api.const';

@Injectable({
  providedIn: 'root',
})
export class TypeService {
  constructor(private http: HttpClient) {}

  fetchTypes() {
    return this.http.get<FetchTypesResponseModel>(
      APIConstants.fetchTypesUrl
    );
  }
}
