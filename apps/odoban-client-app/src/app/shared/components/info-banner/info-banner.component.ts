import { Component, Input, OnInit } from '@angular/core';
import { InfoBannerModel } from './info-banner.model';

@Component({
  selector: 'odoban-web-experience-info-banner',
  templateUrl: './info-banner.component.html',
  styleUrls: ['./info-banner.component.scss'],
})
export class InfoBannerComponent implements OnInit {
  @Input() infoBanner: InfoBannerModel = {} as InfoBannerModel;
  @Input() list = false;

  ngOnInit() {
    if (!this.infoBanner.mobileDescription) {
      this.infoBanner.mobileDescription = this.infoBanner.description;
    }
  }
}
