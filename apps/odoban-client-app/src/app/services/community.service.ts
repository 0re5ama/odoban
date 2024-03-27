import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { APIConstants } from '../constants/api.const';
import { FetchCommunityResponseModel } from '../model/community.model';

@Injectable({
  providedIn: 'root',
})
export class CommunityService {
  constructor(private http: HttpClient) {}

  fetchCommunity() {
    return this.http.get<FetchCommunityResponseModel>(
      APIConstants.fetchCommunityPageUrl
    );
  }
}
