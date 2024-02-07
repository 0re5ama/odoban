import {Component, Input} from '@angular/core';

@Component({
  selector: 'odoban-web-experience-secondary-banner',
  templateUrl: './secondary-banner.component.html',
  styleUrls: ['./secondary-banner.component.scss'],
})
export class SecondaryBannerComponent {
  @Input() backgroundImage: string = '';
  @Input() overlayText: string = '';

}
