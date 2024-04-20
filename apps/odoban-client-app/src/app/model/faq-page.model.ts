import { NewsletterComponentModel } from 'libs/odoban-ui-library/src/lib/newsletter/newsletter.component.model';
import { ResponseModel } from './response.model';
import { ImageModel } from 'libs/odoban-ui-library/src/lib/image/image.model';

export interface FetchFaqPageResponseModel extends ResponseModel<FaqPageResponseModel> {
  data: FaqPageResponseModel;
}

export interface FaqPageResponseModel {
  id: number;
  attributes: FaqPage;
}

export interface FaqPage {
  title: string;
  description: string;
  faqTitle: string;
  createdAt: string;
  updatedAt: string;
  publishedAt: string;
  headerBannerImage: ImageModel;
  newsletterForm: NewsletterComponentModel;
}

