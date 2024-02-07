import { Component, Input } from '@angular/core';

@Component({
  selector: 'odoban-web-experience-helpful-tips-and-tricks',
  templateUrl: './helpful-tips-and-tricks.component.html',
  styleUrls: ['./helpful-tips-and-tricks.component.scss'],
})
export class HelpfulTipsAndTricksComponent {
  @Input() cardData: any;

}
