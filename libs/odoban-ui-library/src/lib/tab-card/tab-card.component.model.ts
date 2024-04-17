import { SafeHtml } from '@angular/platform-browser';
import { ImageModel } from '../image/image.model';

export interface TabCardComponentModel {
  menuItems: TabItem[];
  blogListTitle?: string;
}

export interface TabItem {
  id: number;
  label: string;
  description: SafeHtml;
  blogs: { blogId: number; blogImage: string; blogTitle: string }[];
}
