import { ResponseModel } from './response.model';
import { FetchFragrancesResponseModel} from './fragrance.model';
import { FetchApplicationsResponseModel } from './application.model';
import { FetchTypesResponseModel } from './type.model';
import { FetchLabelsResponseModel } from './label.model';
import { FetchProductBenefitsResponseModel } from './product-benefit.model';
import { FetchWhereSoldResponseModel } from './where-sold.model';
import { FetchCategoriesResponseModel } from './category.model';

export interface FetchSortResponseModel
  extends ResponseModel<SortResponseModel> {
  data: SortResponseModel;
}

export interface SortResponseModel {
  id: number;
  attributes: Sort;
}

export interface Sort {
  createdAt: string;
  updatedAt: string;
  publishedAt: string;
  fragrances: FetchFragrancesResponseModel;
  applications: FetchApplicationsResponseModel;
  mainCategories: FetchCategoriesResponseModel;
  types: FetchTypesResponseModel;
  labels: FetchLabelsResponseModel;
  productBenefits: FetchProductBenefitsResponseModel;
  whereSolds: FetchWhereSoldResponseModel;
}


