import { Component, Input } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'owe-photo-banner',
  templateUrl: './photo-banner.component.html',
  styleUrls: ['./photo-banner.component.scss'],
})
export class PhotoBannerComponent {
  @Input() imageUrl: string = '';
  @Input() buttonText: string = '';
  @Input() link = [] as any[];
  constructor(private router: Router) {}

  onClick() {
    if (this.link && this.link.length) this.router.navigate(this.link);
  }
}
