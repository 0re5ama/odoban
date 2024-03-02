import { Component, Input, OnInit, ViewEncapsulation } from '@angular/core';
import { MegaMenuItem } from './mega-menu.component.model';

@Component({
  selector: 'owe-mega-menu',
  templateUrl: './mega-menu.component.html',
  styleUrls: ['./mega-menu.component.scss'],
  encapsulation: ViewEncapsulation.None,
})
export class MegaMenuComponent {
  @Input() items: MegaMenuItem[] = [];
}
