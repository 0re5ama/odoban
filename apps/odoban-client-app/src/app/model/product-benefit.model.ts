import { ImageModel } from 'libs/odoban-ui-library/src/lib/image/image.model';
import { ResponseModel } from './response.model';

export interface FetchProductBenefitsResponseModel
  extends ResponseModel<ProductBenefitResponseModel[]> {
  data: ProductBenefitResponseModel[];
}

export interface ProductBenefitResponseModel {
  id: number;
  attributes: ProductBenefit;
}

export interface ProductBenefit {
  name: string;
  createdAt: string;
  updatedAt: string;
  productBenefitId: number;
  products: FetchProductResponseModel;
}

export interface FetchProductResponseModel {
  id: number;
  data: ProductResponseModel[];
}

export interface ProductResponseModel {
  id: number;
  attributes: Product;
}

export interface Product {
  title: string;
  createdAt: string;
  updatedAt: string;
  directions: string;
  faqs: string;
  productDetails: string;
  webBullets: string;
  webCopy: string;
  familyCode: string;
  productImage: ImageModel;
}
