import { BaseResponseModel, ResponseModel } from './response.model';
import { Product } from './product.model';

export interface FetchReviewResponseModel
  extends ResponseModel<ReviewResponseModel[]> {
  data: ReviewResponseModel[];
}

export interface ReviewResponseModel {
  id: number;
  attributes: Review;
}

export interface Review {
  name: string;
  description: string;
  rating: number;
  title: string;
  createdAt: string;
  updatedAt: string;
  publishedAt: string;
  product: BaseResponseModel<Product>;
}
