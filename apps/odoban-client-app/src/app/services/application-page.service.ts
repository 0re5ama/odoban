import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { APIConstants } from '../constants/api.const';
import { FetchApplicationPageResponseModel } from '../model/application-page.model';

@Injectable({
  providedIn: 'root',
})
export class ApplicationPageService {
  constructor(private http: HttpClient) {}

  fetchApplicationPage() {
    const params = new HttpParams()
      .set('populate[productSlider][populate]', '*')
      .set('populate[headerBannerImage]', '*')
      .set('populate[blog][populate]', 'postCategories');
    return this.http.get<FetchApplicationPageResponseModel>(
      APIConstants.fetchApplicationsPageUrl, {params}
    );
  }
}
