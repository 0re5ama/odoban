import { ResponseModel } from './response.model';

export interface FetchContactResponseModel
  extends ResponseModel<ContactResponseModel> {
  data: ContactResponseModel;
}

export interface ContactResponseModel {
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
  newsletterForm: NewsletterFormModel;
  headerBannerImage: ImageModel;
}

export interface NewsletterFormModel {
  id: string;
  newsletterTitle: string;
  nameLabel: string;
  emailLabel: string;
  buttonLabel: string;
}

export interface ImageDetailModel {
  name: string;
  alternativeText: string;
  caption: string;
  width: string;
  height: string;
  formats: FormatModel;
  hash: string;
  ext: string;
  mime: string;
  size: string;
  url: string;
  previewUrl: string;
  provider: string;
  provider_metadata: string;
  createdAt: string;
  updatedAt: string;
}

export interface ImageModel extends ResponseModel<ImageResponseModel> {
  data: ImageResponseModel;
}

export interface ImageResponseModel {
  id: number;
  attributes: ImageDetailModel;
}

export interface FormatModel {
  thumbnail: FormatDetailModel;
  small: FormatDetailModel;
  medium: FormatDetailModel;
}

export interface FormatDetailModel {
  name: string;
  hash: string;
  ext: string;
  mime: string;
  path: string;
  width: string;
  height: string;
  size: string;
  url: string;
}
