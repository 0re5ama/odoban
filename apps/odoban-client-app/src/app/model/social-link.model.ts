import { ImageModel } from 'libs/odoban-ui-library/src/lib/image/image.model';
import { ResponseModel } from './response.model';

export interface FetchSocialLinksResponseModel
  extends ResponseModel<SocialLinkResponseModel[]> {
  data: SocialLinkResponseModel[];
}

export interface SocialLinkResponseModel {
  id: number;
  attributes: SocialLink;
}

export interface SocialLink {
  name: string;
  url: string;
  createdAt: string;
  updatedAt: string;
  publishedAt: string;
  standardImage: ImageModel;
  alternateImage: ImageModel;
}
