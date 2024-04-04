import { ImageModel } from 'libs/odoban-ui-library/src/lib/image/image.model';
import { ResponseModel } from './response.model';

export interface FetchScentResponseModel
  extends ResponseModel<ScentResponseModel> {
  data: ScentResponseModel;
}

export interface ScentResponseModel {
  id: number;
  attributes: Scent;
}

export interface Scent {
  sideMenuLabel: string;
  productLinkButtonLabel: string;
  createdAt: string;
  updatedAt: string;
  publishedAt: string;
  productSlider: string;
  headerBannerImage: ImageModel;
  footerBannerImage: ImageModel;
}
