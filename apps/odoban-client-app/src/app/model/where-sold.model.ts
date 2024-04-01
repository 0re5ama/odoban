import { ResponseModel } from './response.model';
import { ImageModel } from './image.model';

export interface FetchWhereSoldResponseModel
  extends ResponseModel<WhereSoldResponseModel[]> {
  data: WhereSoldResponseModel[];
}

export interface WhereSoldResponseModel {
  id: number;
  attributes: WhereSold;
}

export interface WhereSold {
  name: string;
  logo: ImageModel;
}
