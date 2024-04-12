import { ImageModel } from 'libs/odoban-ui-library/src/lib/image/image.model';

export interface MenuItemModel {
  id: number;
  menuItemTitle: string;
  menuItemURL: string;
  menuItemIcon?: ImageModel;
}
