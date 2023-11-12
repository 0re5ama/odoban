import { Component, Input, ViewEncapsulation } from '@angular/core';
import { ProductCardComponentModel } from './product-card.component.model';

@Component({
  selector: 'owe-product-card',
  templateUrl: './product-card.component.html',
  styleUrls: ['./product-card.component.scss'],
  // TODO Find a solution to add back encapsulation.
  encapsulation: ViewEncapsulation.None,
})
export class ProductCardComponent {
  @Input() productCard: ProductCardComponentModel =
    {} as ProductCardComponentModel;
}
