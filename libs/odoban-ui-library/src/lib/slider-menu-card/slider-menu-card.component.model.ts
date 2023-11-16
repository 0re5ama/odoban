export interface SliderMenuCardComponentModel {
  menuItems: SliderMenuItem[];
  productListTitle: string;
}

export interface SliderMenuItem {
  id: string;
  label: string;
  description: string[];
  categories: Category[];
  /**
   * This image needs to be transparent.
   */
  bannerPicture: string;
}

export interface Category {
  id: string;
  imageUrl?: string;
}
