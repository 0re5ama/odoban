import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import {FetchLabelsResponseModel} from '../model/label.model';
import {APIConstants} from '../constants/api.const';

@Injectable({
  providedIn: 'root',
})
export class LabelService {
  constructor(private http: HttpClient) {}

  fetchLabels() {
    return this.http.get<FetchLabelsResponseModel>(
      APIConstants.fetchLabelsUrl
    );
  }
}
