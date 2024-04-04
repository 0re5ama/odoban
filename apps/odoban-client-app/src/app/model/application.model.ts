import { ImageModel } from 'libs/odoban-ui-library/src/lib/image/image.model';
import { ResponseModel } from './response.model';

export interface FetchApplicationsResponseModel
  extends ResponseModel<ApplicationResponseModel[]> {
  data: ApplicationResponseModel[];
}

export interface ApplicationResponseModel {
  id: number;
  attributes: Application;
}

export interface Application {
  name: string;
  applicationId: number;
  color: string;
  description: string;
  image: ImageModel;
  icon: ImageModel;
  pageBackgroundArt: ImageModel;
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
