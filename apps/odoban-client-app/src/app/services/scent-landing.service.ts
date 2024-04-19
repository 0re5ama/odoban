import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { APIConstants } from '../constants/api.const';
import { FetchScentLandingResponseModel } from '../model/scent-landing.model';

@Injectable({
  providedIn: 'root',
})
export class ScentLandingService {
  constructor(private http: HttpClient) {}

  fetchScentLanding() {
    const params = new HttpParams()
      .set('populate[headerBannerImage]', '*')
      .set('populate[productSlider][populate]', '*');
    return this.http.get<FetchScentLandingResponseModel>(
      APIConstants.fetchScentLandingPageUrl, {params}
    );
  }
}
