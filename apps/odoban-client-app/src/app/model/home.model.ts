import { NewsletterComponentModel } from 'libs/odoban-ui-library/src/lib/newsletter/newsletter.component.model';
import { ResponseModel } from './response.model';
import { ImageModel } from 'libs/odoban-ui-library/src/lib/image/image.model';
import { ProductSliderModel } from './product-slider.model';
import { BlogModel } from './blog.model';

export interface FetchHomeResponseModel
  extends ResponseModel<HomeResponseModel> {
  data: HomeResponseModel;
}

export interface HomeResponseModel {
  id: number;
  attributes: Home;
}

export interface Home {
  createdAt: string;
  updatedAt: string;
  publishedAt: string;
  headerBannerTitle: string;
  headerBannerDescription: string;
  headerBannerButtonLabel: string;
  coupleCardTitle: string;
  coupleCardDescription: string;
  coupleCardButtonLabel: string;
  scentTitle: string;
  scentButtonLabel: string;
  photoBannerButtonLabel: string;
  whereSoldTitle: string;
  productSlider: ProductSliderModel;
  coupleCardImage: ImageModel;
  headerBannerImage: ImageModel;
  photoBannerImage: ImageModel;
  blog: BlogModel;
  retailers: string;
}
