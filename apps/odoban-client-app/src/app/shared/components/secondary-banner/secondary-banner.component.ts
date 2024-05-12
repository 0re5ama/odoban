import {Component, Input} from '@angular/core';
import { ImageModel } from '../../../../../../../libs/odoban-ui-library/src/lib/image/image.model';

@Component({
  selector: 'odoban-web-experience-secondary-banner',
  templateUrl: './secondary-banner.component.html',
  styleUrls: ['./secondary-banner.component.scss'],
})
export class SecondaryBannerComponent {
  @Input() image: ImageModel = {} as ImageModel;
  @Input() overlayText = '';
}
