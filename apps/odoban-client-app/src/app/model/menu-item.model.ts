import { ImageModel } from 'libs/odoban-ui-library/src/lib/image/image.model';

export interface MenuItemModel {
  id: number;
  menuItemLabel: string;
  menuItemURL: string;
  menuItemIcon?: ImageModel;
  menuSubItems?: MenuSubItemModel[];
}

export interface MenuSubItemModel {
  id: number;
  menuSubItemLabel: string;
  menuSubItemURL: string;
  menuSubItemIcon?: ImageModel;
}
