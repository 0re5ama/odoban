import { NewsletterComponentModel } from 'libs/odoban-ui-library/src/lib/newsletter/newsletter.component.model';
import { ResponseModel } from './response.model';
import { ImageModel } from 'libs/odoban-ui-library/src/lib/image/image.model';

export interface FetchAboutResponseModel
  extends ResponseModel<AboutResponseModel> {
  data: AboutResponseModel;
}

export interface AboutResponseModel {
  id: number;
  attributes: About;
}

export interface About {
  pageTitle: string;
  entrepreneurDetail: string;
  historyTitle: string;
  historyDetail: string;
  progressDetailCardOneText: string;
  progressDetailCardTwoText: string;
  awardDetailCardOneText: string;
  awardDetailCardTwoTitle: string;
  awardDetailCardTwoText: string;
  goGreenTitle: string;
  goGreenDescription: string;
  createdAt: string;
  updatedAt: string;
  publishedAt: string;
  headerBannerImage: ImageModel;
  entrepreneurImage: ImageModel;
  progressDetailCardOneImage: ImageModel;
  progressDetailCardTwoImage: ImageModel;
  awardDetailCardOneImageOne: ImageModel;
  awardDetailCardOneImageTwo: ImageModel;
  awardDetailCardTwoImage: ImageModel;
  goGreenCards: GoGreenCard[];
  newsletterForm: NewsletterComponentModel;

  noNatzDescription: string;
  noNatzLogo: ImageModel;
}

export interface GoGreenCard {
  id: number;
  goGreenCardTitle: string;
  goGreenCardText: string;
}
