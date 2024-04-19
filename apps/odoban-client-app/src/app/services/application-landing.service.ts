import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { APIConstants } from '../constants/api.const';
import { FetchApplicationLandingResponseModel } from '../model/application-landing.model';

@Injectable({
  providedIn: 'root',
})
export class ApplicationLandingService {
  constructor(private http: HttpClient) {}

  fetchApplicationLanding() {
    const params = new HttpParams()
      .set('populate[headerBannerImage]', '*')
      .set('populate[productSlider][populate]', '*');
    return this.http.get<FetchApplicationLandingResponseModel>(
      APIConstants.fetchApplicationLandingPageUrl, {params}
    );
  }
}
