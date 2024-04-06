import { ProductModel } from './product.model';

export interface ScentModel {
  id: number;
  label: string;
  image: string;
  color: string;
  background: string;
  bgImageUrl: string;
  products?: ProductModel[];
}
