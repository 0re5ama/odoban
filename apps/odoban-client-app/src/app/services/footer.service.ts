import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { APIConstants } from '../constants/api.const';
import { FetchFooterResponseModel } from '../model/footer.model';

@Injectable({
  providedIn: 'root',
})
export class FooterService {
  constructor(private http: HttpClient) {}

  fetchFooter() {
    const params = new HttpParams()
      .set('populate[footerMainLogo]', '*')
      .set('populate[footerLogos][populate]', '*')
      .set('populate[menuItems][populate]', '*')
      .set('populate[otherLinks]', '*');
    return this.http.get<FetchFooterResponseModel>(APIConstants.fetchFooterUrl, {params});
  }
}
