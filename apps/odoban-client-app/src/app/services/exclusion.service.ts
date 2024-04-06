import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { FetchExclusionResponseModel } from '../model/exclusion.model';
import { APIConstants } from '../constants/api.const';

@Injectable({
  providedIn: 'root',
})
export class ExclusionService {
  constructor(private http: HttpClient) {}

  fetchExclusion() {
    return this.http.get<FetchExclusionResponseModel>(
      APIConstants.fetchExclusionUrl
    );
  }
}
