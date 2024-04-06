export interface ImageDetailModel {
  name: string;
  alternativeText: string;
  caption: string;
  width: string;
  height: string;
  formats: FormatModel;
  hash: string;
  ext: string;
  mime: string;
  size: string;
  url: string;
  previewUrl: string;
  provider: string;
  provider_metadata: string;
  createdAt: string;
  updatedAt: string;
}

export interface ImageModel {
  data: ImageResponseModel;
}

export interface ImageResponseModel {
  id: number;
  attributes: ImageDetailModel;
}

export interface FormatModel {
  thumbnail: FormatDetailModel;
  small: FormatDetailModel;
  medium: FormatDetailModel;
  large: FormatDetailModel;
}

export interface FormatDetailModel {
  name: string;
  hash: string;
  ext: string;
  mime: string;
  path: string;
  width: string;
  height: string;
  size: string;
  url: string;
}

export enum ImageSize {
  thumbnail,
  small,
  medium,
  large,
}
