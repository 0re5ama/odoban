import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { FetchApplicationsResponseModel } from '../model/application.model';
import { APIConstants } from '../constants/api.const';

@Injectable({
  providedIn: 'root',
})
export class ApplicationService {
  constructor(private http: HttpClient) {}

  fetchApplications() {
    const params = new HttpParams()
      .set('populate[icon]', '*')
      .set('populate[alternateIcon]', '*')
      .set('populate[products][populate]', 'productImage');
    return this.http.get<FetchApplicationsResponseModel>(
      APIConstants.fetchApplicationsUrl, {params}
    );
  }
}
