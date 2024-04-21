import { ProductCardComponentModel } from '../product-card/product-card.component.model';
import { ImageCardModel } from '../image-card/image-card-model';

export interface CarouselComponentModel {
  carouselOption: CarouselOption;
  cards?: ProductCardComponentModel[];
  images?: ImageCardModel[];
  link?: any[];
}

export enum CarouselOption {
  PRODUCT_CARD,
  IMAGE_CARD,
}
