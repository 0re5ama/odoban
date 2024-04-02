import { ResponseModel } from './response.model';
import { FragranceResponseModel} from './fragrance.model';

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
  mainCategories: string;
  types: string;
  labels: string;
  productBenefits: string;

}

export interface FetchFragranceResponseModel {
  data: FragranceResponseModel[];
}

