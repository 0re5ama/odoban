import { Component, Input } from '@angular/core';
import { CarouselComponentModel } from '@odoban-web-experience/odoban-ui-library';
import { ImageCardModel } from './image-card-model';

@Component({
  selector: 'owe-image-card',
  templateUrl: './image-card.component.html',
  styleUrls: ['./image-card.component.scss'],
})
export class ImageCardComponent {
  @Input() imageCard: ImageCardModel =
    {} as ImageCardModel;

  onClick() {
    console.log(this.imageCard.image);
  }
}
