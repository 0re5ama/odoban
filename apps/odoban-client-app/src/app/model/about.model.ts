import { NewsletterComponentModel } from 'libs/odoban-ui-library/src/lib/newsletter/newsletter.component.model';
import { ResponseModel } from './response.model';
import { ImageModel } from './image.model';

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
}

export interface GoGreenCard {
  id: number;
  goGreenCardOneTitle: string;
  goGreenCardOneText: string;
  goGreenCardTwoTitle: string;
  goGreenCardTwoText: string;
  goGreenCardThreeTitle: string;
  goGreenCardThreeText: string;
  goGreenCardFourTitle: string;
  goGreenCardFiveTitle: string;
  goGreenCardFourText: string;
  goGreenCardFiveText: string;
  goGreenCardSixTitle: string;
  goGreenCardSixText: string;
}
