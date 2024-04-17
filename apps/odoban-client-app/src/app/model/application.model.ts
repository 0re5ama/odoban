import { ImageModel } from 'libs/odoban-ui-library/src/lib/image/image.model';
import { ResponseModel } from './response.model';
import { FetchProductResponseModel } from './product.model';

export interface FetchApplicationsResponseModel
  extends ResponseModel<ApplicationResponseModel[]> {
  data: ApplicationResponseModel[];
}

export interface ApplicationResponseModel {
  id: number;
  attributes: Application;
}

export interface Application {
  name: string;
  applicationId: number;
  color: string;
  description: string;
  image: ImageModel;
  icon: ImageModel;
  alternateIcon: ImageModel;
  pageBackgroundArt: ImageModel;
  products: FetchProductResponseModel;
}
