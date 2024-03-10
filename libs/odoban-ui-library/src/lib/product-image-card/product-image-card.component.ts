import { Component, ViewEncapsulation } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'owe-product-image-card',
  templateUrl: './product-image-card.component.html',
  styleUrl: './product-image-card.component.scss',
  encapsulation: ViewEncapsulation.None,
})
export class ProductImageCardComponent {
  setActiveClass = false;
  setactive() {
    this.setActiveClass = true;
  }
}
