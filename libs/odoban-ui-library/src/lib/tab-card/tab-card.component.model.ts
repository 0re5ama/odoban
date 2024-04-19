import { SafeHtml } from '@angular/platform-browser';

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
