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
