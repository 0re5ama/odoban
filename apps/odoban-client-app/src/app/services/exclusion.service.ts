import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { FetchExclusionResponseModel } from '../model/exclusion.model';
import { APIConstants } from '../constants/api.const';

@Injectable({
  providedIn: 'root',
})
export class ExclusionService {
  constructor(private http: HttpClient) {}

  fetchExclusion() {
    const params = new HttpParams().set('populate', '*');
    return this.http.get<FetchExclusionResponseModel>(
      APIConstants.fetchExclusionUrl, {params}
    );
  }
}
