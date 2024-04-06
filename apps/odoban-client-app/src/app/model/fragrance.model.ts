import { ImageModel } from 'libs/odoban-ui-library/src/lib/image/image.model';
import { ResponseModel } from './response.model';
import { FetchProductResponseModel } from './product.model';

export interface FetchFragrancesResponseModel
  extends ResponseModel<FragranceResponseModel[]> {
  data: FragranceResponseModel[];
}

export interface FragranceResponseModel {
  id: number;
  attributes: Fragrance;
}

export interface Fragrance {
  name: string;
  fragranceId: number;
  color: string;
  description: string;
  image: ImageModel;
  icon: ImageModel;
  pageBackgroundArt: ImageModel;
  pageBannerImage: ImageModel;
  products: FetchProductResponseModel;
}
