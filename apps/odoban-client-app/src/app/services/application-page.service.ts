import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { APIConstants } from '../constants/api.const';
import { FetchApplicationPageResponseModel } from '../model/application-page.model';

@Injectable({
  providedIn: 'root',
})
export class ApplicationPageService {
  constructor(private http: HttpClient) {}

  fetchApplicationPage() {
    return this.http.get<FetchApplicationPageResponseModel>(
      APIConstants.fetchApplicationsPageUrl
    );
  }
}
