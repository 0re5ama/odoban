import { ScentModel } from './scent.model';

export interface ProductModel {
  id: string;
  title: string;
  image: string;
  rating: number;
  descriptionText: string[];
  descriptionBullets?: string[];
  scents: ScentModel[];
}
