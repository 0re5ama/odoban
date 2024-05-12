import { ImageModel } from 'libs/odoban-ui-library/src/lib/image/image.model';
import { ResponseModel } from './response.model';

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
  whereSoldId: number;
  url: string;
}
