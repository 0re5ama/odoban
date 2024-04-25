import { ImageModel } from 'libs/odoban-ui-library/src/lib/image/image.model';
import { BaseResponseModel, ListResponseModel } from './response.model';
import { ProductCardComponentModel } from '@odoban-web-experience/odoban-ui-library';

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
  fragrance: BaseResponseModel<ProductFragrance>;
  applications: ListResponseModel<ProductApplication>;
  labels: ListResponseModel<CommonDetail>;
  productBenefits: ListResponseModel<CommonDetail>;
  types: ListResponseModel<CommonDetail>;
  whereSold: ListResponseModel<CommonDetail>;
  mainCategories: ListResponseModel<ProductCategory>;
  safetyDataSheet: ImageModel;
  ingredients: ImageModel;
  availableOptions: ListResponseModel<Product>;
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

export interface ProductAvailableOption {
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

export function MapProductToCard(prod: Product): ProductCardComponentModel {
  return {
    imageUrl: prod.productImage?.data?.attributes?.formats?.thumbnail?.url,
    title: prod.title,
    description: prod.productDetails,
    actionButtonLabel: 'Learn More',
    bgColor: 'green',
    link: ['/products', prod.productId],
  };
}
