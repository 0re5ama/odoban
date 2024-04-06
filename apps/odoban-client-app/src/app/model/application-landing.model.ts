import { ProductSliderModel } from './product-slider.model';
import { ResponseModel } from './response.model';
import { ImageModel } from 'libs/odoban-ui-library/src/lib/image/image.model';

export interface FetchApplicationLandingResponseModel
  extends ResponseModel<ApplicationLandingResponseModel> {
  data: ApplicationLandingResponseModel;
}

export interface ApplicationLandingResponseModel {
  id: number;
  attributes: ApplicationLanding;
}

export interface ApplicationLanding {
  headerBannerImage: ImageModel;
  productSlider: ProductSliderModel;
}

