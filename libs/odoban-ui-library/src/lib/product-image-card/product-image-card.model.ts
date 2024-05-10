import { ListResponseModel } from '../helpful-tips-and-tricks/helpful-tips-and-tricks.component.model';
import { ImageModel } from '../image/image.model';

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
  applications: ListResponseModel<{ name: string }>;
  productId: number;
  productDetails: string;
  webBullets: string;
  webCopy: string;
  familyCode: string;
  productImage: ImageModel;
}
