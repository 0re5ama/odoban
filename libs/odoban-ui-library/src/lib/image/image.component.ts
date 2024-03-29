import { Component, Input, ViewEncapsulation } from '@angular/core';
import { CarouselComponentModel } from '@odoban-web-experience/odoban-ui-library';
import { ImageModel } from './image.model';

@Component({
  selector: 'owe-image',
  templateUrl: './image.component.html',
  styleUrls: ['./image.component.scss'],
  // TODO Find a solution to add back encapsulation.
  encapsulation: ViewEncapsulation.None,
})
export class ImageComponent {
  @Input() image: ImageModel = {} as ImageModel;

  onClick() {
    console.log(this.image.image);
  }
}
