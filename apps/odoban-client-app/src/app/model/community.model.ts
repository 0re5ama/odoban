import { NewsletterComponentModel } from 'libs/odoban-ui-library/src/lib/newsletter/newsletter.component.model';
import { ResponseModel } from './response.model';
import { ImageModel } from 'libs/odoban-ui-library/src/lib/image/image.model';

export interface FetchCommunityResponseModel
  extends ResponseModel<CommunityResponseModel> {
  data: CommunityResponseModel;
}

export interface CommunityResponseModel {
  id: number;
  attributes: Community;
}

export interface Community {
  coupleCardTitle: string;
  odoBanditsTitle: string;
  odoBanditsDescription: string;
  odoBanditsButtonLabel: string;
  odoShowTitle: string;
  odoShowDescription: string;
  odoShowButtonLabel: string;
  createdAt: string;
  updatedAt: string;
  publishedAt: string;
  coupleCardImage: ImageModel;
  odoBanditsLogo: ImageModel;
  odoShowLogo: ImageModel;
  newsletterForm: NewsletterComponentModel;
  headerBannerImage: ImageModel;
}
