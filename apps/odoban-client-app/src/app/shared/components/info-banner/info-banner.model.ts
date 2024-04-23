import { ImageModel } from "libs/odoban-ui-library/src/lib/image/image.model";

export interface InfoBannerModel {
  title: string;
  description: string;
  buttonText?: string;
  buttonLink?: any[];
  productImage: ImageModel;
  bgColor?: string;
  descriptionColor?: string;
  titleColor?: string;
  mobileDescription?:string;
}
