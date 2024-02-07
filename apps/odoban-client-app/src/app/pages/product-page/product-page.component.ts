import { Component, Input } from '@angular/core';

@Component({
  selector: 'odoban-web-experience-product-page',
  templateUrl: './product-page.component.html',
  styleUrls: ['./product-page.component.scss'],
})
export class ProductPageComponent {

  cardDataList = [
    { imageUrl: 'assets/our-story-header.png', title: 'Card 1', description: 'Deoes Odoban Disinfectant kill Coronovirus' },
    { imageUrl: 'assets/our-story-header.png', title: 'Card 2', description: 'Deoes Odoban Disinfectant kill Coronovirus' },
    { imageUrl: 'assets/our-story-header.png', title: 'Card 1', description: 'Deoes Odoban Disinfectant kill Coronovirus' },
    { imageUrl: 'assets/our-story-header.png', title: 'Card 2', description: 'Deoes Odoban Disinfectant kill Coronovirus' },
    // Add more data as needed
  ];

  
}
