import { Component, Input, OnInit, ViewEncapsulation } from '@angular/core';
import { CarouselResponsiveOptions } from 'primeng/carousel';
import { ProductCardComponent } from '../product-card/product-card.component';
import {
  CarouselComponentModel,
  CarouselOption,
} from './carousel.component.model';
import { Router } from '@angular/router';
import { ProductCardComponentModel } from '../product-card/product-card.component.model';

@Component({
  selector: 'owe-carousel',
  templateUrl: './carousel.component.html',
  styleUrls: ['./carousel.component.scss'],
  // TODO Find a solution to add back encapsulation.
  encapsulation: ViewEncapsulation.None,
})
export class CarouselComponent implements OnInit {
  @Input() carouselOptions: CarouselComponentModel =
    {} as CarouselComponentModel;

  responsiveOptions: CarouselResponsiveOptions[] | undefined;
  constructor(private router: Router) {}

  onClickCard(card: ProductCardComponentModel) {
    if (card?.link) this.router.navigate(card.link);
  }

  ngOnInit(): void {
    this.responsiveOptions = [
      {
        breakpoint: '1600px',
        numVisible: 6,
        numScroll: 1,
      },
      {
        breakpoint: '1400px',
        numVisible: 5,
        numScroll: 1,
      },
      {
        breakpoint: '991px',
        numVisible: 4,
        numScroll: 1,
      },
      {
        breakpoint: '767px',
        numVisible: 3,
        numScroll: 1,
      },
      {
        breakpoint: '512px',
        numVisible: 2,
        numScroll: 1,
      },
    ];
  }

  protected readonly CarouselOption = CarouselOption;
}
