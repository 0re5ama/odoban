import { ImageModel } from "../image/image.model";

export interface ProductImageCard {
  familyCode: string;
  selectedIndex: number;
  products: CardProduct[];
}

export interface CardProduct {
  title: string;
  createdAt: string;
  updatedAt: string;
  directions: string;
  faqs: string;
  productDetails: string;
  webBullets: string;
  webCopy: string;
  familyCode: string;
  productImage: ImageModel;
}
