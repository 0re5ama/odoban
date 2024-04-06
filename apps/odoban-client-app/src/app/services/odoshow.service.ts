import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { APIConstants } from '../constants/api.const';
import { FetchOdoShowResponseModel } from '../model/odoshow.model';

@Injectable({
  providedIn: 'root',
})
export class OdoShowService {
  constructor(private http: HttpClient) {}

  fetchOdoShow() {
    return this.http.get<FetchOdoShowResponseModel>(
      APIConstants.fetchMediaPageUrl
    );
  }
}
