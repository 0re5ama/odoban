import { ImageModel } from 'libs/odoban-ui-library/src/lib/image/image.model';
import { ResponseModel } from './response.model';

export interface FetchTypesResponseModel
  extends ResponseModel<TypeResponseModel[]> {
  data: TypeResponseModel[];
}

export interface TypeResponseModel {
  id: number;
  attributes: Type;
}

export interface Type {
  name: string;
  createdAt: string;
  updatedAt: string;
  typeId: number;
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
