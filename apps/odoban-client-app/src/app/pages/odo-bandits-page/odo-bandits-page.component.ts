import { Component, ViewEncapsulation } from '@angular/core';

@Component({
  selector: 'odoban-web-experience-odo-bandits-page',
  templateUrl: './odo-bandits-page.component.html',
  styleUrls: ['./odo-bandits-page.component.scss'],
  encapsulation: ViewEncapsulation.None,
})
export class OdoBanditsPageComponent {
  visible = false;
  showDialog() {
    //Open a form modal
    this.visible = true;
  }
}
