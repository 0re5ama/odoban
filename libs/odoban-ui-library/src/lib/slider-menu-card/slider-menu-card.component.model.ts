import { SafeHtml } from '@angular/platform-browser';

export interface SliderMenuCardComponentModel {
  menuItems: SliderMenuItem[];
  productListTitle?: string;
}

export interface SliderMenuItem {
  id: number;
  label: string;
  description: SafeHtml;
  products: {productId: number, productImage: string, productTitle: string}[];
  /**
   * This image needs to be transparent.
   */
  bannerPicture: string;
}

export interface Category {
  id: string;
  imageUrl?: string;
}
