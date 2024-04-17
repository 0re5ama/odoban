import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { APIConstants } from '../constants/api.const';
import { FetchFooterResponseModel } from '../model/footer.model';

@Injectable({
  providedIn: 'root',
})
export class FooterService {
  constructor(private http: HttpClient) {}

  fetchFooter() {
    return this.http.get<FetchFooterResponseModel>(APIConstants.fetchFooterUrl);
  }
}
