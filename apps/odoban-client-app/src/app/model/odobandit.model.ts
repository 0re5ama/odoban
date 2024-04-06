import { NewsletterComponentModel } from 'libs/odoban-ui-library/src/lib/newsletter/newsletter.component.model';
import { ResponseModel } from './response.model';
import { ImageModel } from 'libs/odoban-ui-library/src/lib/image/image.model';

export interface FetchOdoBanditResponseModel
  extends ResponseModel<OdoBanditResponseModel> {
  data: OdoBanditResponseModel;
}

export interface OdoBanditResponseModel {
  id: number;
  attributes: OdoBandit;
}

export interface OdoBandit {
  title: string;
  description: string;
  joinButtonLabel: string;
  fanBoxTitle: string;
  fanName: string;
  fanDetail: string;
  createdAt: string;
  updatedAt: string;
  publishedAt: string;
  headerBannerImage: ImageModel;
  pageHeaderBannerLogo: ImageModel;
  fanImage: ImageModel;
  newsletterForm: NewsletterComponentModel;
}
