import { ImageModel } from 'libs/odoban-ui-library/src/lib/image/image.model';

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
  productId: number;
  createdAt: string;
  updatedAt: string;
  directions: string;
  faqs: string;
  productDetails: string;
  webBullets: string;
  webCopy: string;
  familyCode: string;
  productImage: ImageModel;
  fragrance: ResponseModel<ProductFragrance>;
  applications: ListResponseModel<ProductApplication>;
  labels: ListResponseModel<CommonDetail>;
  productBenefits: ListResponseModel<CommonDetail>;
  types: ListResponseModel<CommonDetail>;
  whereSold: ListResponseModel<CommonDetail>;
  mainCategories: ResponseModel<ProductCategory>;
  safetyDataSheet: ImageModel;
  ingredients: ImageModel;
  availableOptions: ListResponseModel<AvailableOption>;
}

interface ResponseModel<T> {
  data: {
    id: number;
    attributes: T;
  };
}

interface ListResponseModel<T> {
  data: {
    id: number;
    attributes: T;
  }[];
}

interface ProductFragrance {
  name: string;
  color: string;
  description: string;
  createdAt: string;
  updatedAt: string;
}

interface ProductApplication {
  name: string;
  color: string;
  description: string;
  createdAt: string;
  updatedAt: string;
}

interface CommonDetail {
  name: string;
  createdAt: string;
  updatedAt: string;
}

interface ProductCategory {
  name: string;
  createdAt: string;
  updatedAt: string;
  pageBannerTitle: string;
  pageBannerDescription: string;
}

interface AvailableOption {
  title: string;
  createdAt: string;
  updatedAt: string;
  directions: string;
  faqs: string;
  productDetails: string;
  webBullets: string;
  webCopy: string;
  familyCode: string;
}
