export interface ProductModel {
  id: string;
  title: string;
  rating: number;
  descriptionText: string[];
  descriptionBullets?: string[];
  scents: {label: string, image: string, color: string, background: string}[];
}
