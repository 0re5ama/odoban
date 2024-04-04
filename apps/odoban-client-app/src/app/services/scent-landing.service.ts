import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { APIConstants } from '../constants/api.const';
import { FetchScentLandingResponseModel } from '../model/scent-landing.model';

@Injectable({
  providedIn: 'root',
})
export class ScentLandingService {
  constructor(private http: HttpClient) {}

  fetchScentLanding() {
    return this.http.get<FetchScentLandingResponseModel>(
      APIConstants.fetchScentLandingPageUrl
    );
  }
}
