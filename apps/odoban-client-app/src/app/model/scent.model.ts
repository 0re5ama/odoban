import { NewsletterComponentModel } from 'libs/odoban-ui-library/src/lib/newsletter/newsletter.component.model';
import { ResponseModel } from './response.model';
import { ImageModel } from './image.model';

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
