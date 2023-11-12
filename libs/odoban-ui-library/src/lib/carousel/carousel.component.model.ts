import { ProductCardComponentModel } from '../product-card/product-card.component.model';

export interface CarouselComponentModel {
  carouselOption: CarouselOption;
  cards?: ProductCardComponentModel[];
}

export enum CarouselOption {
  PRODUCT_CARD,
}
