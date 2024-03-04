import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { APIConstants } from '../constants/api.const';
import { FetchContactResponseModel } from '../model/contact.model';

@Injectable({
  providedIn: 'root',
})
export class ContactService {
  constructor(private http: HttpClient) {}

  fetchContact() {
    return this.http.get<FetchContactResponseModel>(
      APIConstants.fetchContactUrl
    );
  }
}
