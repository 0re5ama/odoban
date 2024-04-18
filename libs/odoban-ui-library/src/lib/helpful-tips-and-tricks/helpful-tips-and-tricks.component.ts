import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'owe-helpful-tips-and-tricks',
  templateUrl: './helpful-tips-and-tricks.component.html',
  styleUrl: './helpful-tips-and-tricks.component.scss',
})
export class HelpfulTipsAndTricksComponent {
  @Input() cardData: any;
}
