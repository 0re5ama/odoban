import { Component, Input, OnInit, ViewEncapsulation } from '@angular/core';
import { MegaMenuItem } from './mega-menu.component.model';

@Component({
  selector: 'owe-mega-menu',
  templateUrl: './mega-menu.component.html',
  styleUrls: ['./mega-menu.component.scss'],
  encapsulation: ViewEncapsulation.None,
})
export class MegaMenuComponent {
  learnMoreActive = false;
  @Input() items: MegaMenuItem[] = [];
  learnMenu = {} as MegaMenuItem;
  showMore(flag: boolean) {
    this.learnMoreActive = flag;
  }

  ngOnChanges() {
    this.learnMenu =
      this.items.find((x) => x.label == 'Learn') || ({} as MegaMenuItem);
  }
}
