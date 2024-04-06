import { NewsletterComponentModel } from 'libs/odoban-ui-library/src/lib/newsletter/newsletter.component.model';
import { ResponseModel } from './response.model';
import { ImageModel } from 'libs/odoban-ui-library/src/lib/image/image.model';
import { ProductSliderModel } from './product-slider.model';
import { BlogModel } from './blog.model';

export interface FetchProductHomePageResponseModel
  extends ResponseModel<ProductHomePageResponseModel> {
  data: ProductHomePageResponseModel;
}

export interface ProductHomePageResponseModel {
  id: number;
  attributes: ProductHomePage;
}

export interface ProductHomePage {
  applicationsTitle: string;
  applicationsDetailTitleOne: string;
  applicationsDetailTextOne: string;
  applicationsDetailTitleTwo: string;
  applicationsDetailTextTwo: string;
  scentsTitle: string;
  scentsButtonLabel: string;
  createdAt: string;
  updatedAt: string;
  publishedAt: string;
  headerBannerImage: ImageModel;
  productSlider: ProductSliderModel;
  applicationsDetailImage: ImageModel;
  applicationsBannerImage: ImageModel;
  blog: BlogModel;
}
