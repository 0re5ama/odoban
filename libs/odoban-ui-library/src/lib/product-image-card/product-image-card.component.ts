import { Component, Input, ViewEncapsulation } from '@angular/core';
import { CardProduct, ProductImageCard } from './product-image-card.model';
import { ImageModel, ImageSize } from '../image/image.model';
import { Router } from '@angular/router';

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

  constructor(private router: Router) {}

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

  gotoLink() {
    console.log('prodprod', this.card.products, this.selectedIndex);
    this.router.navigate([
      'products',
      this.card.products[this.selectedIndex].productId,
    ]);
  }
}
