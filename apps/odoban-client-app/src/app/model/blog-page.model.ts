import { ProductSliderModel } from './product-slider.model';
import { ResponseModel } from './response.model';
import { ImageModel } from 'libs/odoban-ui-library/src/lib/image/image.model';

export interface FetchBlogPageResponseModel
  extends ResponseModel<BlogPageResponseModel> {
  data: BlogPageResponseModel;
}

export interface BlogPageResponseModel {
  id: number;
  attributes: BlogPage;
}

export interface BlogPage {
  title: string;
  searchBarLabel: string;
  createdAt: string;
  updatedAt: string;
  publishedAt: string;
  headerBannerImage: ImageModel;
}
