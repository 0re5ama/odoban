import { Component, Input, OnChanges, ViewEncapsulation } from '@angular/core';
import { ImageModel, ImageSize } from './image.model';

@Component({
  selector: 'owe-image',
  templateUrl: './image.component.html',
  styleUrls: ['./image.component.scss'],
  // TODO Find a solution to add back encapsulation.
  encapsulation: ViewEncapsulation.None,
})
export class ImageComponent implements OnChanges {
  @Input() image? = {} as ImageModel;
  @Input() className: string = '';
  @Input() imageSize?: ImageSize;

  src: string = '';

  ngOnChanges() {
    if (!this.image) return;
    switch (this.imageSize) {
      case ImageSize.thumbnail:
        this.src =
          this.image.data.attributes.formats.thumbnail.url ??
          this.image.data.attributes.url;
        break;
      case ImageSize.small:
        this.src =
          this.image.data.attributes.formats.small.url ??
          this.image.data.attributes.url;
        break;
      case ImageSize.medium:
        this.src =
          this.image.data.attributes.formats.medium.url ??
          this.image.data.attributes.url;
        break;
      case ImageSize.large:
        this.src =
          this.image.data.attributes.formats.large.url ??
          this.image.data.attributes.url;
        break;
      default:
        this.src = this.image.data.attributes.url;
    }

    this.src = this.src || '/assets/odoban-logo-web.png';
  }
}
