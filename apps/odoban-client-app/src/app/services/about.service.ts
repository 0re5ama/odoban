import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { APIConstants } from '../constants/api.const';
import { FetchAboutResponseModel } from '../model/about.model';

@Injectable({
  providedIn: 'root',
})
export class AboutService {
  constructor(private http: HttpClient) {}

  fetchAbout() {
    return this.http.get<FetchAboutResponseModel>(
      APIConstants.fetchAboutPageUrl
    );
  }
}
