import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { FetchFuzzySearchResponseModel } from '../model/fuzzy-search.model';
import { APIConstants } from '../constants/api.const';

@Injectable({
    providedIn: 'root',
  })

export class FuzzySearchService {
    constructor(private http: HttpClient) {}

    fetchFuzzySearch() {
        const params = new HttpParams().set('query', '*');
        return this.http.get<FetchFuzzySearchResponseModel> (
            APIConstants.fetchFuzzySearchPageUrl,
            { params }
            );
    }
}
