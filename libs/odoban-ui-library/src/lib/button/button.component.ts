import { Component, Input, ViewEncapsulation } from '@angular/core';

@Component({
  selector: 'owe-button',
  templateUrl: './button.component.html',
  styleUrls: ['./button.component.scss'],
  // TODO Find a solution to add back encapsulation.
  encapsulation: ViewEncapsulation.None,
})
export class ButtonComponent {
  @Input() styleClass: string = '';


  @Input() label: string = '';


  @Input() text: boolean = false;

  @Input() onClick = () => {};
}
