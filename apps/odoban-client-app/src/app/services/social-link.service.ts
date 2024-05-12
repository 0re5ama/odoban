import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { FetchSocialLinksResponseModel } from '../model/social-link.model';
import { APIConstants } from '../constants/api.const';

@Injectable({
  providedIn: 'root',
})
export class SocialLinkService {
  constructor(private http: HttpClient) {}

  fetchSocialLinks() {
    const params = new HttpParams()
      .set('populate[alternateImage]', '*')
      .set('populate[standardImage]', '*');
    return this.http.get<FetchSocialLinksResponseModel>(
      APIConstants.fetchSocialLinksUrl,
      { params }
    );
  }
}
