import { NewsletterComponentModel } from 'libs/odoban-ui-library/src/lib/newsletter/newsletter.component.model';
import { ResponseModel } from './response.model';
import { ImageModel } from 'libs/odoban-ui-library/src/lib/image/image.model';

export interface FetchScentLandingResponseModel
  extends ResponseModel<ScentLandingResponseModel> {
  data: ScentLandingResponseModel;
}

export interface ScentLandingResponseModel {
  id: number;
  attributes: ScentLanding;
}

export interface ScentLanding {
  headerBannerImage: ImageModel;
  productSlider: ProductSliderModel;
}

export interface ProductSliderModel {
  id: number;
  sectionLabel: string;
  allProductsLabel: string;
  allProductsImage: ImageModel;
}
