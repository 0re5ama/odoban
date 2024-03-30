import { ImageModel } from './image.model';
import { ResponseModel } from './response.model';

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
  fragranceId: string;
  color: string;
  description: string;
  image: ImageModel;
  icon: ImageModel;
}
