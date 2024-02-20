import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { FetchFragrancesResponseModel } from '../model/fragrance.model';
import { APIConstants } from '../constants/api.const';

@Injectable({
  providedIn: 'root',
})
export class FragranceService {
  constructor(private http: HttpClient) {}

  fetchFragrances() {
    return this.http.get<FetchFragrancesResponseModel>(
      APIConstants.fetchFragrancesUrl
    );
  }
}
