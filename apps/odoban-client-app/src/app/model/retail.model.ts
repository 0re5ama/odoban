import { ImageModel } from "libs/odoban-ui-library/src/lib/image/image.model";

export interface FetchRetailResponseModel {
  data: RetailResponseModel[];
}

export interface RetailResponseModel {
  id: number;
  attributes: Retail;
}

export interface Retail {
  name: string;
  createdAt: string;
  updatedAt: string;
  logo: ImageModel;
}
