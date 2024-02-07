import { Component } from '@angular/core';

@Component({
  selector: 'odoban-web-experience-product-home-page',
  templateUrl: './product-home-page.component.html',
  styleUrls: ['./product-home-page.component.scss'],
})
export class ProductHomePageComponent {
  cardDataList = [
    { imageUrl: 'assets/our-story-header.png', title: 'Card 1', description: 'Deoes Odoban Disinfectant kill Coronovirus' },
    { imageUrl: 'assets/our-story-header.png', title: 'Card 2', description: 'Deoes Odoban Disinfectant kill Coronovirus' },
    { imageUrl: 'assets/our-story-header.png', title: 'Card 1', description: 'Deoes Odoban Disinfectant kill Coronovirus' },
    { imageUrl: 'assets/our-story-header.png', title: 'Card 2', description: 'Deoes Odoban Disinfectant kill Coronovirus' },
    // Add more data as needed
  ];
}
