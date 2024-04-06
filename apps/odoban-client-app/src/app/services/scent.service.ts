import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { APIConstants } from '../constants/api.const';
import { FetchScentResponseModel } from '../model/scent.model';

@Injectable({
  providedIn: 'root',
})
export class ScentService {
  constructor(private http: HttpClient) {}

  fetchScent() {
    return this.http.get<FetchScentResponseModel>(
      APIConstants.fetchScentPageUrl
    );
  }
}
