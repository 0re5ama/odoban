import { ResponseModel } from './response.model';


export interface FetchFaqResponseModel extends ResponseModel<FaqResponseModel[]> {
  data: FaqResponseModel[];
}

export interface FaqResponseModel {
  id: number;
  attributes: Faq;
}

export interface Faq {
  faqId: number;
  createdAt: string;
  updatedAt: string;
  publishedAt: string;
  title: string;
  description: string;
  category: string;
}
