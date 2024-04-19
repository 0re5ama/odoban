import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { FetchFragrancesResponseModel } from '../model/fragrance.model';
import { APIConstants } from '../constants/api.const';

@Injectable({
  providedIn: 'root',
})
export class FragranceService {
  constructor(private http: HttpClient) {}

  fetchFragrances() {
    const params = new HttpParams()
      .set('populate[image]', '*')
      .set('populate[icon]', '*')
      .set('populate[pageBackgroundArt]', '*')
      .set('populate[pageBannerImage]', '*')
      .set('populate[products][populate]', 'productImage');
    return this.http.get<FetchFragrancesResponseModel>(
      APIConstants.fetchFragrancesUrl, {params}
    );
  }
}
