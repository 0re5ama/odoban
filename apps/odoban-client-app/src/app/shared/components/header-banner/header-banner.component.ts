import { Component, Input } from '@angular/core';
import { ImageModel } from 'libs/odoban-ui-library/src/lib/image/image.model';

@Component({
  selector: 'odoban-web-experience-header-banner',
  templateUrl: './header-banner.component.html',
  styleUrls: ['./header-banner.component.scss'],
})
export class HeaderBannerComponent {
  @Input() src: string = 'assets/header-banner.png';
  @Input() image: ImageModel = {} as ImageModel;
}
