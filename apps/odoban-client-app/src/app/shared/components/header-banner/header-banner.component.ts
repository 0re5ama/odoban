import { Component, Input } from '@angular/core';

@Component({
  selector: 'odoban-web-experience-header-banner',
  templateUrl: './header-banner.component.html',
  styleUrls: ['./header-banner.component.scss'],
})
export class HeaderBannerComponent {
  @Input() src: string = 'assets/header-banner.png';
}
