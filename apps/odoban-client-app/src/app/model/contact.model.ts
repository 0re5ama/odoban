import { ResponseModel } from './response.model';

export interface FetchContactResponseModel
  extends ResponseModel<ContactResponseModel> {
  data: ContactResponseModel;
}

export interface ContactResponseModel {
  id: number;
  attributes: Contact;
}

export interface Contact {
  title: string;
  formTitle: string;
  description: string;
  nameLabel: string;
  emailAddressLabel: string;
  phoneNumberLabel: string;
  messagesLabel: string;
  buttonLabel: string;
  socialLinksLabel: string;
  createdAt: string;
  updatedAt: string;
  publishedAt: string;
}
