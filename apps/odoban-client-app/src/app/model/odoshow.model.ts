import { ImageModel } from 'libs/odoban-ui-library/src/lib/image/image.model';
import { NewsletterComponentModel } from '../shared/components/newsletter/newsletter.component.model';
import { ResponseModel } from './response.model';

export interface FetchOdoShowResponseModel
  extends ResponseModel<OdoShowResponseModel> {
  data: OdoShowResponseModel;
}

export interface OdoShowResponseModel {
  id: number;
  attributes: OdoShow;
}

export interface OdoShow {
  title: string;
  description: string;
  watchMediaButtonLabel: string;
  createdAt: string;
  updatedAt: string;
  publishedAt: string;
  listenMediaButtonLabel: string;
  listenMediaIFrameURL: string;
  headerBannerImage: ImageModel;
  pageHeaderBannerLogo: ImageModel;
  mediaLinks: MediaLinks;
  newsletterForm: NewsletterComponentModel;
}

export interface MediaLinks {
  id: number;
  media1Id: string;
  media2Id: string;
  media3Id: string;
  media4Id: string;
  media5Id: string;
  media6Id: string;
}
