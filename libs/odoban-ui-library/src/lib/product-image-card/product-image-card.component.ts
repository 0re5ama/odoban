import { Component, Input, ViewEncapsulation } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CardProduct, ProductImageCard } from './product-image-card.model';
import { ImageModel, ImageSize } from '../image/image.model';

@Component({
  selector: 'owe-product-image-card',
  templateUrl: './product-image-card.component.html',
  styleUrl: './product-image-card.component.scss',
  encapsulation: ViewEncapsulation.None,
})
export class ProductImageCardComponent {
  selectedIndex: number = 0;
  image = {} as ImageModel;
  desc = '';

  @Input() card: ProductImageCard = {
    familyCode: '',
    selectedIndex: 0,
    products: [],
  };

  setActiveClass = false;
  readonly ImageSize = ImageSize;
  selectedProduct = {} as CardProduct;
  setactive() {
    this.setActiveClass = true;
  }

  selectProduct(index: number) {
    this.selectedIndex = index;
    this.image = this.card.products[index].productImage;
  }

  ngOnInit() {
    this.selectedIndex = this.card.selectedIndex;
    this.image = this.card.products[0].productImage;
    this.desc = this.card.products[0].webCopy;
  }
}
