import { ProductSliderModel } from './product-slider.model';
import { ResponseModel } from './response.model';
import { ImageModel } from 'libs/odoban-ui-library/src/lib/image/image.model';

export interface FetchCategoriesPageResponseModel
  extends ResponseModel<CategoriesPageResponseModel> {
  data: CategoriesPageResponseModel;
}

export interface CategoriesPageResponseModel {
  id: number;
  attributes: CategoriesPage;
}

export interface CategoriesPage {
  filterSubmitButtonLabel: string;
  filterClearButtonLabel: string;
  productListButtonLabel: string;
  createdAt: string;
  updatedAt: string;
  publishedAt: string;
  headerBannerImage: ImageModel;
  productSlider: ProductSliderModel;
}
