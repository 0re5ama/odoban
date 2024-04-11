import { ImageModel } from 'libs/odoban-ui-library/src/lib/image/image.model';
import { ResponseModel } from './response.model';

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
  productsTitle: string;
  companyTitle: string;
  quickLinksTitle: string;
  products: MenuItemModel[];
  company: MenuItemModel[];
  otherLinks: MenuItemModel[];
  quickLinks: MenuItemModel[];
  footerMainLogo: ImageModel;
  footerLogos: MenuItemModel[];
}

export interface MenuItemModel {
  id: number;
  menuItemTitle: string;
  menuItemURL: string;
  menuItemIcon?: ImageModel;
}
