import { Component, Input } from '@angular/core';

@Component({
  selector: 'odoban-web-experience-helpful-tips',
  templateUrl: './helpful-tips.component.html',
  styleUrl: './helpful-tips.component.scss',
})
export class HelpfulTipsComponent {
  @Input() cardData: any;
}
