import { ImageModel } from 'libs/odoban-ui-library/src/lib/image/image.model';
import { ResponseModel } from './response.model';
import { ProductSliderModel } from './product-slider.model';

export interface FetchCategoryPageResponseModel
  extends ResponseModel<CategoryPageResponseModel> {
  data: CategoryPageResponseModel;
}

export interface CategoryPageResponseModel {
  id: number;
  attributes: CategoryPage;
}

export interface CategoryPage {
  filterSubmitButtonLabel: string;
  filterClearButtonLabel: string;
  productListButtonLabel: string;
  createdAt: string;
  updatedAt: string;
  publishedAt: string;
  headerBannerImage: ImageModel;
  productSlider: ProductSliderModel;
}
