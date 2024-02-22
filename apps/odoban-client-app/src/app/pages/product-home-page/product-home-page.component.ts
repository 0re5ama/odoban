import { Component } from '@angular/core';

@Component({
  selector: 'odoban-web-experience-product-home-page',
  templateUrl: './product-home-page.component.html',
  styleUrls: ['./product-home-page.component.scss'],
})
export class ProductHomePageComponent {
  cardDataList = [
    { imageUrl: 'assets/helpfulTipsImage 1.png', title: 'Card 1', description: 'Deoes Odoban Disinfectant kill Coronovirus' },
    { imageUrl: 'assets/helpfulTipsImage 2.png', title: 'Card 2', description: 'Deoes Odoban Disinfectant kill Coronovirus' },
    { imageUrl: 'assets/helpfulTipsImage 4.png', title: 'Card 1', description: 'Deoes Odoban Disinfectant kill Coronovirus' },
    { imageUrl: 'assets/helpfulTipsImage 3.png', title: 'Card 2', description: 'Deoes Odoban Disinfectant kill Coronovirus' },
    // Add more data as needed
  ];

  applications =[
    { imageUrl: 'assets/pet.png', title: 'Pet', link: 'www.google.com' },
    { imageUrl: 'assets/bathroom-button.png', title: 'Bathroom', link: 'www.google.com' },
    { imageUrl: 'assets/fire-button.png', title: 'Fire/Flood', link: 'www.google.com' },
    { imageUrl: 'assets/fabrics-button.png', title: 'Fabrics', link: 'www.google.com' },
    { imageUrl: 'assets/carpet-button.png', title: 'Carpet', link: 'www.google.com' },
    { imageUrl: 'assets/hard-floor-button.png', title: 'Hard Floor', link: 'www.google.com' },
    { imageUrl: 'assets/laundry-button.png', title: 'Laundry', link: 'www.google.com' },
    { imageUrl: 'assets/mold-button.png', title: 'Mold', link: 'www.google.com' },
    { imageUrl: 'assets/urine-odor-button.png', title: 'Urine Odor', link: 'www.google.com' },
    { imageUrl: 'assets/waste-button.png', title: 'Waste', link: 'www.google.com' },

  ]
}
