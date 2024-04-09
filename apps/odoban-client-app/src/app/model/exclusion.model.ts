import { ResponseModel } from './response.model';
import { FetchFragrancesResponseModel} from './fragrance.model';
import { FetchApplicationsResponseModel } from './application.model';
import { FetchLabelsResponseModel } from './label.model';
import { FetchTypesResponseModel } from './type.model';
import { FetchProductBenefitsResponseModel } from './product-benefit.model';
import { FetchWhereSoldResponseModel } from './where-sold.model';
import { FetchCategoriesResponseModel } from './category.model';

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
  fragrances: FetchFragrancesResponseModel;
  applications: FetchApplicationsResponseModel;
  mainCategories: FetchCategoriesResponseModel;
  types: FetchTypesResponseModel;
  labels: FetchLabelsResponseModel;
  productBenefits: FetchProductBenefitsResponseModel;
  whereSolds: FetchWhereSoldResponseModel;
}


