import { Component, Input, ViewEncapsulation } from '@angular/core';
import { InfoCoupleCardsComponentModel } from './info-couple-cards.component.model';
import { ImageSize } from '../image/image.model';

@Component({
  selector: 'owe-info-couple-cards',
  templateUrl: './info-couple-cards.component.html',
  styleUrls: ['./info-couple-cards.component.scss'],
  // TODO Find a solution to add back encapsulation.
  encapsulation: ViewEncapsulation.None,
})
export class InfoCoupleCardsComponent {
  readonly ImageSize = ImageSize;
  @Input() card: InfoCoupleCardsComponentModel =
    {} as InfoCoupleCardsComponentModel;
}
