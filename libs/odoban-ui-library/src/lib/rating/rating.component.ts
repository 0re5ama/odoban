import { Component, Input, ViewEncapsulation } from '@angular/core';

@Component({
  selector: 'owe-rating',
  templateUrl: './rating.component.html',
  styleUrls: ['./rating.component.scss'],
  // TODO Find a solution to add back encapsulation.
  encapsulation: ViewEncapsulation.None,
})
export class RatingComponent {
  @Input() value: number = 0;

  @Input() readonly: boolean = false;

  @Input() styleClass: string = '';
}
