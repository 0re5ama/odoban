import { ResponseModel } from './response.model';
import { FragranceResponseModel} from './fragrance.model';
import { CategoryResponseModel, FetchCategoriesResponseModel } from './category.model';

export interface FetchExclusionResponseModel
  extends ResponseModel<ExclusionResponseModel> {
  data: ExclusionResponseModel;
}

export interface ExclusionResponseModel {
  id: number;
  attributes: Exclusion;
}

export interface Exclusion {
  createdAt: string;
  updatedAt: string;
  publishedAt: string;
  fragrances: FetchFragranceResponseModel;
  applications: string;
  mainCategories: FetchCategoriesResponseModel;
  types: string;
  labels: string;
  productBenefits: string;

}

export interface FetchFragranceResponseModel {
  data: FragranceResponseModel[];
}

export interface FetchCategoryResponseModel {
  data: CategoryResponseModel[];
}

