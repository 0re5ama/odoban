import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { APIConstants } from '../constants/api.const';
import { FetchSortResponseModel } from '../model/sort.model';

@Injectable({
  providedIn: 'root',
})
export class SortService {
  constructor(private http: HttpClient) {}

  fetchSort() {
    const params = new HttpParams().set('populate', '*');
    return this.http.get<FetchSortResponseModel>(
      APIConstants.fetchSortUrl, {params}
    );
  }
}
