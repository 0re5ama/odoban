import { Component, Input, ViewEncapsulation } from '@angular/core';
import { ProductCardComponentModel } from './product-card.component.model';
import { Router } from '@angular/router';

@Component({
  selector: 'owe-product-card',
  templateUrl: './product-card.component.html',
  styleUrls: ['./product-card.component.scss'],
  // TODO Find a solution to add back encapsulation.
  encapsulation: ViewEncapsulation.None,
})
export class ProductCardComponent {
  constructor(private router: Router) {}
  @Input() productCard: ProductCardComponentModel =
    {} as ProductCardComponentModel;

  gotoLink() {
    this.router.navigate(this.productCard.link || []);
  }
}
