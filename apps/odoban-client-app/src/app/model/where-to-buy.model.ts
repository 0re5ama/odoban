import { ImageModel } from 'libs/odoban-ui-library/src/lib/image/image.model';
import { ResponseModel } from './response.model';

export interface FetchWhereToBuyResponseModel
  extends ResponseModel<WhereToBuyResponseModel> {
  data: WhereToBuyResponseModel;
}

export interface WhereToBuyResponseModel {
  id: number;
  attributes: WhereToBuy;
}

export interface WhereToBuy {
  headerBannerText: string;
  footerBannerText: string;
  createdAt: string;
  updatedAt: string;
  publishedAt: string;
  headerBannerImage: ImageModel;
  footerBannerImage: ImageModel;
}
