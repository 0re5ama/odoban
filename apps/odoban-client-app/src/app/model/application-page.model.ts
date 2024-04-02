import { ResponseModel } from './response.model';
import { ImageModel } from './image.model';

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
  productSlider: string;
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
