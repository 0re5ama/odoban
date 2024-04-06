import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { FetchApplicationsResponseModel } from '../model/application.model';
import { APIConstants } from '../constants/api.const';

@Injectable({
  providedIn: 'root',
})
export class ApplicationService {
  constructor(private http: HttpClient) {}

  fetchApplications() {
    return this.http.get<FetchApplicationsResponseModel>(
      APIConstants.fetchApplicationsUrl
    );
  }
}
