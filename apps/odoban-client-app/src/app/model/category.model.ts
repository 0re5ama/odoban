import { ImageModel } from 'libs/odoban-ui-library/src/lib/image/image.model';
import { ResponseModel } from './response.model';
import { FetchProductResponseModel } from './product.model';

export interface FetchCategoriesResponseModel
  extends ResponseModel<CategoryResponseModel[]> {
  data: CategoryResponseModel[];
}

export interface CategoryResponseModel {
  id: number;
  attributes: Category;
}

export interface Category {
  name: string;
  categoryId: number;
  pageBannerTitle: string;
  pageBannerdescription: string;
  categoryImage: ImageModel;
  products: FetchProductResponseModel;
}

