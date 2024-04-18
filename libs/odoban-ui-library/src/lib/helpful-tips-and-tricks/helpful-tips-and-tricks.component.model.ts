import { ImageModel } from 'libs/odoban-ui-library/src/lib/image/image.model';
// import { BaseResponseModel, ListResponseModel } from './response.model';

export interface BaseResponseModel<T> {
  data: {
    id: number;
    attributes: T;
  };
}

export interface ListResponseModel<T> {
  data: {
    id: number;
    attributes: T;
  }[];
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
  attributes: PostCategory;
}

export interface PostCategory {
  categoryId: number;
  name: string;
  createdAt: string;
  updatedAt: string;
  publishedAt: string;
  posts: ListResponseModel<Post>;
}

export interface Post {
  postId: number;
  title: string;
  content: string;
  slug: string;
  createdAt: string;
  updatedAt: string;
  publishedAt: string;
  coverImage: ImageModel;
  categories: ListResponseModel<BaseResponseModel<PostCategory>>;
}
