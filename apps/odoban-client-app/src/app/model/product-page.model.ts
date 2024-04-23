import { BlogModel } from './blog.model';
import { ProductSliderModel } from './product-slider.model';
import { ResponseModel } from './response.model';

export interface FetchProductPageResponseModel
  extends ResponseModel<ProductPageResponseModel> {
  data: ProductPageResponseModel;
}

export interface ProductPageResponseModel {
  id: number;
  attributes: ProductPage;
}

export interface ProductPage {
  availableOptionsLabel: string;
  reviewTitle: string;
  addReviewButtonLabel: string;
  reviewOptionLabel: string;
  viewMoreReviewsButtonLabel: string;
  createdAt: string;
  updatedAt: string;
  publishedAt: string;
  blog: BlogModel;
  productSlider: ProductSliderModel;
}
