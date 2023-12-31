import { Component, Input } from '@angular/core';
import { InfoBannerModel } from './info-banner.model';

@Component({
  selector: 'odoban-web-experience-info-banner',
  templateUrl: './info-banner.component.html',
  styleUrls: ['./info-banner.component.scss']
})
export class InfoBannerComponent {
  @Input() infoBanner: InfoBannerModel = {} as InfoBannerModel;
}
