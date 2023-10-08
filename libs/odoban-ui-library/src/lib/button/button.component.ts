import { Component, Input } from '@angular/core';

@Component({
  selector: 'owe-button',
  templateUrl: './button.component.html',
  styleUrls: ['./button.component.scss'],
})
export class ButtonComponent {

  @Input()
  styleClass: string = '';

  @Input()
  label: string = '';
}
