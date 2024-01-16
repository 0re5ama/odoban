import { Component, Input } from '@angular/core';

@Component({
  selector: 'owe-photo-banner',
  templateUrl: './photo-banner.component.html',
  styleUrls: ['./photo-banner.component.scss'],
})
export class PhotoBannerComponent {
  @Input() imageUrl: string = '';
  @Input() buttonText: string = 'Become an OdoBandits member!';

  onClick() {
    // Handle the click event
  }
}
