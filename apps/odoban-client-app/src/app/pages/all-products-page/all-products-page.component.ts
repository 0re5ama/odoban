import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProductCardComponentModel } from '@odoban-web-experience/odoban-ui-library';

@Component({
  selector: 'odoban-web-experience-all-products-page',
  templateUrl: './all-products-page.component.html',
  styleUrl: './all-products-page.component.scss',
})
export class AllProductsPageComponent {
  productOptions: ProductCardComponentModel[] = [
    {
      imageUrl: 'assets/scent-11.png',
      title: 'Product B',
      actionButtonLabel: 'Learn More',
    },
    {
      imageUrl: 'assets/scent-11.png',
      title: 'Product C',
      actionButtonLabel: 'Learn More',
    },
    {
      imageUrl: 'assets/scent-11.png',
      title: 'Product D',
      actionButtonLabel: 'Learn More',
    },
    {
      imageUrl: 'assets/scent-11.png',
      title: 'Product E',
      actionButtonLabel: 'Learn More',
    },
    {
      imageUrl: 'assets/scent-11.png',
      title: 'Product F',
      actionButtonLabel: 'Learn More',
    },
    {
      imageUrl: 'assets/scent-11.png',
      title: 'Product G',
      actionButtonLabel: 'Learn More',
    },
    {
      imageUrl: 'assets/scent-11.png',
      title: 'Product H',
      actionButtonLabel: 'Learn More',
    },
    {
      imageUrl: 'assets/scent-11.png',
      title: 'Product I',
      actionButtonLabel: 'Learn More',
    },
  ];
}
