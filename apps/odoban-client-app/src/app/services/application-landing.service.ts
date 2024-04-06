import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { APIConstants } from '../constants/api.const';
import { FetchApplicationLandingResponseModel } from '../model/application-landing.model';

@Injectable({
  providedIn: 'root',
})
export class ApplicationLandingService {
  constructor(private http: HttpClient) {}

  fetchApplicationLanding() {
    return this.http.get<FetchApplicationLandingResponseModel>(
      APIConstants.fetchApplicationLandingPageUrl
    );
  }
}
