import { SafeHtml } from '@angular/platform-browser';
import { ImageModel } from '../image/image.model';

export interface SliderMenuCardComponentModel {
  menuItems: SliderMenuItem[];
  productListTitle?: string;
}

export interface SliderMenuItem {
  id: number;
  label: string;
  description: SafeHtml;
  products: { productId: number; productImage: string; productTitle: string }[];
  link?: any[];
  /**
   * This image needs to be transparent.
   */
  bannerPicture: ImageModel;
}

export enum SliderFooter {
  Products,
  Link,
}

export interface Category {
  id: string;
  imageUrl?: string;
}
