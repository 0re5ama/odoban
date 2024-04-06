import { NewsletterComponentModel } from 'libs/odoban-ui-library/src/lib/newsletter/newsletter.component.model';
import { ResponseModel } from './response.model';
import { ImageModel } from 'libs/odoban-ui-library/src/lib/image/image.model';

export interface FetchFAQResponseModel extends ResponseModel<FAQResponseModel> {
  data: FAQResponseModel;
}

export interface FAQResponseModel {
  id: number;
  attributes: FAQ;
}

export interface FAQ {
  title: string;
  description: string;
  faqTitle: string;
  createdAt: string;
  updatedAt: string;
  publishedAt: string;
  headerBannerImage: ImageModel;
  faqs: FetchFAQModel;
  newsletterForm: NewsletterComponentModel;
}

export interface FetchFAQModel {
  data: FAQModel[];
}

export interface FAQModel {
  id: number;
  attributes: FAQItemModel;
}

export interface FAQItemModel {
  createdAt: string;
  updatedAt: string;
  publishedAt: string;
  title: string;
  description: string;
  category: string;
}
