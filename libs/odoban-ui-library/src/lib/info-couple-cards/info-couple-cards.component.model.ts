import { ImageModel } from '../image/image.model';

export interface InfoCoupleCardsComponentModel {
  title: string;
  description: string;
  buttonLabel: string;
  buttonLink?: any[];
  image: ImageModel;
}
