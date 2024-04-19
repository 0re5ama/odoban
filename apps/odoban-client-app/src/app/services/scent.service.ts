import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { APIConstants } from '../constants/api.const';
import { FetchScentResponseModel } from '../model/scent.model';

@Injectable({
  providedIn: 'root',
})
export class ScentService {
  constructor(private http: HttpClient) {}

  fetchScent() {
    const params = new HttpParams()
      .set('populate[headerBannerImage]', '*')
      .set('populate[productSlider][populate]', '*')
      .set('populate[footerBannerImage]', 'footerBannerImage');
    return this.http.get<FetchScentResponseModel>(
      APIConstants.fetchScentPageUrl, {params}
    );
  }
}
