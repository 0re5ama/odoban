import { ImageModel } from 'libs/odoban-ui-library/src/lib/image/image.model';
import { ResponseModel } from './response.model';
import { ProductSliderModel } from './product-slider.model';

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

export interface BlogModel {
  id: number;
  sectionLabel: string;
  postCategories: FetchPostCategoryResponseModel;
}

export interface FetchPostCategoryResponseModel {
  data: PostCategoryResponseModel[];
}

export interface PostCategoryResponseModel {
  id: number;
  attributes: PostCategoryModel;
}

export interface PostCategoryModel {
  name: string;
  createdAt: string;
  updatedAt: string;
  publishedAt: string;
}
