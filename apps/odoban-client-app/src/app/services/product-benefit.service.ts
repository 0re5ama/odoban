import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import {FetchProductBenefitsResponseModel} from '../model/product-benefit.model';
import {APIConstants} from '../constants/api.const';

@Injectable({
  providedIn: 'root',
})
export class ProductBenefitService {
  constructor(private http: HttpClient) {}

  fetchProductBenefits() {
    const params = new HttpParams().set('populate[products][populate]', 'productImage');
    return this.http.get<FetchProductBenefitsResponseModel>(
      APIConstants.fetchProductBenefitsUrl, {params}
    );
  }
}
