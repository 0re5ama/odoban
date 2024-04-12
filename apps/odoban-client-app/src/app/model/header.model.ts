import { ImageModel } from 'libs/odoban-ui-library/src/lib/image/image.model';
import { ResponseModel } from './response.model';
import { MenuItemModel } from './menu-item.model';

export interface FetchHeaderResponseModel
  extends ResponseModel<HeaderResponseModel> {
  data: HeaderResponseModel;
}

export interface HeaderResponseModel {
  id: number;
  attributes: Header;
}

export interface Header {
  productsLabel: string;
  applicationsLabel: string;
  fragrancesLabel: string;
  learnLabel: string;
  whereSoldLabel: string;
  searchBarLabel: string;
  createdAt: string;
  updatedAt: string;
  publishedAt: string;
  productsItems: MenuItemModel;
  applicationsItems: MenuItemModel;
  fragrancesItems: MenuItemModel;
  learnItems: MenuItemModel[];
}
