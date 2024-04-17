import { ImageModel } from 'libs/odoban-ui-library/src/lib/image/image.model';
import { ResponseModel } from './response.model';
import { MenuItemModel, MenuSubItemModel } from './menu-item.model';

export interface FetchFooterResponseModel
  extends ResponseModel<FooterResponseModel> {
  data: FooterResponseModel;
}

export interface FooterResponseModel {
  id: number;
  attributes: Footer;
}

export interface Footer {
  newsletterTitle: string;
  newsletterDescription: string;
  newsletterButtonLabel: string;
  contactButtonLabel: string;
  copyrightDescription: string;
  otherLinks: MenuSubItemModel[];
  footerMainLogo: ImageModel;
  footerLogos: MenuSubItemModel[];
  menuItems: MenuItemModel[];
}
