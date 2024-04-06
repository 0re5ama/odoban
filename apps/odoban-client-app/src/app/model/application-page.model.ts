import { ImageModel } from 'libs/odoban-ui-library/src/lib/image/image.model';
import { ResponseModel } from './response.model';
import { ProductSliderModel } from './product-slider.model';
import { BlogModel } from './blog.model';

export interface FetchApplicationPageResponseModel
  extends ResponseModel<ApplicationPageResponseModel> {
  data: ApplicationPageResponseModel;
}

export interface ApplicationPageResponseModel {
  id: number;
  attributes: ApplicationPage;
}

export interface ApplicationPage {
  sideMenuLabel: string;
  productLinkButtonLabel: string;
  createdAt: string;
  updatedAt: string;
  publishedAt: string;
  productSlider: ProductSliderModel;
  headerBannerImage: ImageModel;
  blog: BlogModel;
}
