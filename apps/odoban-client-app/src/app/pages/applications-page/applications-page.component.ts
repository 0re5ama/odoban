import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'odoban-web-experience-applications-page',
  templateUrl: './applications-page.component.html',
  styleUrl: './applications-page.component.scss',
})
export class ApplicationsPageComponent {
  cardDataList = [
    {
      imageUrl: 'assets/helpfulTipsImage 1.png',
      title: 'Card 1',
      description: 'Deoes Odoban Disinfectant kill Coronovirus',
    },
    {
      imageUrl: 'assets/helpfulTipsImage 2.png',
      title: 'Card 2',
      description: 'Deoes Odoban Disinfectant kill Coronovirus',
    },
    {
      imageUrl: 'assets/helpfulTipsImage 4.png',
      title: 'Card 1',
      description: 'Deoes Odoban Disinfectant kill Coronovirus',
    },
    {
      imageUrl: 'assets/helpfulTipsImage 3.png',
      title: 'Card 2',
      description: 'Deoes Odoban Disinfectant kill Coronovirus',
    },
    // Add more data as needed
  ];
  // first = 0;

  // rows = 10;

  // onPageChange(event: PageEvent) {
  //   this.first = event.first;
  //   this.rows = event.rows;
  // }
}
