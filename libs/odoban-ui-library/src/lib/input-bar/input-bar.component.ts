import { Component, ViewEncapsulation } from '@angular/core';

@Component({
  selector: 'owe-input-bar',
  templateUrl: './input-bar.component.html',
  styleUrls: ['./input-bar.component.scss'],
  // TODO Find a solution to add back encapsulation.
  encapsulation: ViewEncapsulation.None,
})
export class InputBarComponent {}
