import { Component, Input, OnInit, ViewEncapsulation } from '@angular/core';
import { InfoBannerModel } from './info-banner.model';
import { ImageSize } from 'libs/odoban-ui-library/src/lib/image/image.model';
import { Router } from '@angular/router';

@Component({
  selector: 'odoban-web-experience-info-banner',
  templateUrl: './info-banner.component.html',
  styleUrls: ['./info-banner.component.scss'],
  encapsulation: ViewEncapsulation.None,
})
export class InfoBannerComponent implements OnInit {
  @Input() infoBanner: InfoBannerModel = {} as InfoBannerModel;
  @Input() list = false;

  readonly ImageSize = ImageSize;
  constructor(private router: Router) {}

  ngOnInit() {
    if (!this.infoBanner.mobileDescription) {
      this.infoBanner.mobileDescription = this.infoBanner.description;
    }
  }

  gotoLink = () => {
    this.router.navigate(this.infoBanner.buttonLink || []);
  };
}
