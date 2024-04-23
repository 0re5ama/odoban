import { Component, Input } from '@angular/core';
import { MenuItem } from 'primeng/api';
import { ProductDetailsTabMenuModel } from './product-details-tab-menu-model';
import { Product } from '../../../model/product.model';

@Component({
  selector: 'odoban-web-experience-product-details-tab-menu',
  templateUrl: './product-details-tab-menu.component.html',
  styleUrls: ['./product-details-tab-menu.component.scss'],
})
export class ProductDetailsTabMenuComponent {
  menuItems: MenuItem[];
  activeContent: string;

  @Input() product? = {} as  Product;

  constructor() {
    this.menuItems = [
      { label: 'More Details', command: (event) => {
        this.updateContent('More Details'); }},
      { label: 'Directions', command: (event) => {
        this.updateContent('Directions'); }},
      { label: 'FAQs', command: (event) => {
        this.updateContent('FAQs'); }},
      { label: 'SDS & Ingredients', command: (event) => {
        this.updateContent('SDS & Ingredients'); }}
    ];

    this.activeContent = 'More Details';
  }

  updateContent(content: string) {
    this.activeContent = content;
  }
}
