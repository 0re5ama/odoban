import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { APIConstants } from '../constants/api.const';
import {
  FetchProductResponseModel,
  Product,
  ProductResponseModel,
} from '../model/product.model';
import { Observable, map, tap } from 'rxjs';
import {
  FetchReviewResponseModel,
  Review,
  ReviewResponseModel,
} from '../model/review.model';
import {
  FilterGroupModel,
  FilterModel,
} from 'libs/odoban-ui-library/src/lib/filter-sidebar/filter-sidebar.component.model';

@Injectable({
  providedIn: 'root',
})
export class ProductService {
  constructor(private http: HttpClient) {}

  getProductById(id: number): Observable<Product | undefined> {
    const res = this.http
      .get<FetchProductResponseModel>(APIConstants.fetchProductsUrl)
      .pipe(
        map((res) => {
          const product =
            res.data.find((p) => p.id == id) || ({} as ProductResponseModel);
          product.attributes.productId = id;
          const options = product.attributes.availableOptions.data
            .map((opt) => {
              let prod =
                res.data.find((p) => p.id == opt.id) ||
                ({} as ProductResponseModel);
              if (prod && prod.attributes) prod.attributes.productId = opt.id;
              return prod;
            })
            .filter((x) => x.id);
          product.attributes.availableOptions = { data: options };
          return product.attributes;
        })
      );

    return res;
  }

  getProductReviewById(id: number): Observable<Review[] | undefined> {
    const res = this.http
      .get<FetchReviewResponseModel>(APIConstants.fetchReviewsUrl)
      .pipe(
        map((res) => {
          const reviews =
            res.data.filter((p) => p.attributes.product.data.id == id) ||
            ({} as ReviewResponseModel);
          return reviews.map((rev) => rev.attributes);
        })
      );
    return res;
  }

  fetchProductById() {
    return this.http.get<FetchProductResponseModel>(
      APIConstants.fetchProductsUrl
    );
  }

  fetchProducts() {
    const params = new HttpParams().set('populate', '*');
    return this.http.get<FetchProductResponseModel>(
      APIConstants.fetchProductsUrl,
      { params }
    );
  }

  getFilters(): Observable<FilterGroupModel[]> {
    const res = this.http
      .get<FetchProductResponseModel>(APIConstants.fetchProductsUrl)
      .pipe(
        map((res) => {
          const labels = res.data.flatMap(
            (prod) => prod.attributes.labels.data
          );
          const cats = res.data.flatMap(
            (prod) => prod.attributes.mainCategories.data
          );
          const scents = res.data.map((prod) => prod.attributes.fragrance.data);
          const applications = res.data.flatMap(
            (prod) => prod.attributes.applications.data
          );
          const types = res.data.flatMap((prod) => prod.attributes.types.data);
          const benefits = res.data.flatMap(
            (prod) => prod.attributes.productBenefits.data
          );
          let labelGroup = {
            id: 'label',
            title: 'Label',
            filters: [...new Set(labels.map((x) => x.id))]
              .map((x) => labels.find((y) => y.id == x)!)
              .map<FilterModel>((label) => ({
                id: label.id,
                title: label.attributes.name,
                selected: false,
              })),
          };

          let catGroup = {
            id: 'cat',
            title: 'Product Category',
            filters: [...new Set(cats.map((x) => x.id))]
              .map((x) => cats.find((y) => y.id == x)!)
              .map<FilterModel>((label) => ({
                id: label.id,
                title: label.attributes.name,
                selected: false,
              })),
          };

          let scentGroup = {
            id: 'scent',
            title: 'Scents',
            filters: [...new Set(scents.map((x) => x.id))]
              .map((x) => scents.find((y) => y.id == x)!)
              .map<FilterModel>((label) => ({
                id: label.id,
                title: label.attributes.name,
                selected: false,
              })),
          };

          let applicationGroup = {
            id: 'application',
            title: 'Application',
            filters: [...new Set(applications.map((x) => x.id))]
              .map((x) => applications.find((y) => y.id == x)!)
              .map<FilterModel>((label) => ({
                id: label.id,
                title: label.attributes.name,
                selected: false,
              })),
          };

          let typeGroup = {
            id: 'type',
            title: 'Type',
            filters: [...new Set(types.map((x) => x.id))]
              .map((x) => types.find((y) => y.id == x)!)
              .map<FilterModel>((label) => ({
                id: label.id,
                title: label.attributes.name,
                selected: false,
              })),
          };

          let benefitGroup = {
            id: 'benefit',
            title: 'Product Benefit',
            filters: [...new Set(benefits.map((x) => x.id))]
              .map((x) => benefits.find((y) => y.id == x)!)
              .map<FilterModel>((label) => ({
                id: label.id,
                title: label.attributes.name,
                selected: false,
              })),
          };
          return [
            labelGroup,
            catGroup,
            scentGroup,
            applicationGroup,
            typeGroup,
            benefitGroup,
          ];
        })
      );
    return res;
  }
}
