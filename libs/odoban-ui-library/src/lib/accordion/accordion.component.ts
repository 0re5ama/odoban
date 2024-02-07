import { Component, Input, ViewEncapsulation } from '@angular/core';
import { AccordionComponentModel } from './accordion.component.model';

@Component({
  selector: 'owe-accordion',
  templateUrl: './accordion.component.html',
  styleUrls: ['./accordion.component.scss'],
  // TODO Find a solution to add back encapsulation.
  encapsulation: ViewEncapsulation.None,
})
export class AccordionComponent {
  @Input() faqs: AccordionComponentModel[] = [] as AccordionComponentModel[];
}
