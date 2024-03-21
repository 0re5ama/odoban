import { Component, ViewEncapsulation } from '@angular/core';
import { CommonModule } from '@angular/common';

interface PageEvent {
  first: number;
  rows: number;
  page: number;
  pageCount: number;
}

@Component({
  selector: 'odoban-web-experience-blog-page',
  templateUrl: './blog-page.component.html',
  styleUrl: './blog-page.component.scss',
  encapsulation: ViewEncapsulation.None,
})
export class BlogPageComponent {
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
  first = 0;

  rows = 10;

  onPageChange(event: PageEvent) {
    this.first = event.first;
    this.rows = event.rows;
  }
}
