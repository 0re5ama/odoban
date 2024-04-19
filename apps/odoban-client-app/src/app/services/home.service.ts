import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { APIConstants } from '../constants/api.const';
import { FetchHomeResponseModel } from '../model/home.model';

@Injectable({
  providedIn: 'root',
})
export class HomeService {
  constructor(private http: HttpClient) {}

  fetchHome() {
    const params = new HttpParams()
      .set('populate[headerBannerImage]', '*')
      .set('populate[productSlider][populate]', '*')
      .set('populate[coupleCardImage]', '*')
      .set('populate[photoBannerImage]', '*')
      .set('populate[blog][populate]', '*')
      .set('populate[retailers][populate]', 'logo');
    return this.http.get<FetchHomeResponseModel>(APIConstants.fetchHomePageUrl, {params});
  }
}
