import { Component, Input, ViewEncapsulation } from '@angular/core';
import { InfoCoupleCardsComponentModel } from './info-couple-cards.component.model';
import { ImageSize } from '../image/image.model';
import { Router } from '@angular/router';

@Component({
  selector: 'owe-info-couple-cards',
  templateUrl: './info-couple-cards.component.html',
  styleUrls: ['./info-couple-cards.component.scss'],
  // TODO Find a solution to add back encapsulation.
  encapsulation: ViewEncapsulation.None,
})
export class InfoCoupleCardsComponent {
  readonly ImageSize = ImageSize;
  constructor(private router: Router) {}
  @Input() card: InfoCoupleCardsComponentModel =
    {} as InfoCoupleCardsComponentModel;

  @Input() gotoLink = () => {
    if (this.card.buttonLink) {
      this.router.navigate(this.card.buttonLink);
    }
  };
}
