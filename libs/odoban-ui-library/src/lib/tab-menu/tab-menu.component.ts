import { Component, EventEmitter, Input, OnInit, Output, ViewEncapsulation } from '@angular/core';
import { MenuItem } from 'primeng/api';
import { ImageCardModel } from '../image-card/image-card-model';

@Component({
  selector: 'owe-tab-menu',
  templateUrl: './tab-menu.component.html',
  styleUrls: ['./tab-menu.component.scss'],
  // TODO Find a solution to add back encapsulation.
  encapsulation: ViewEncapsulation.None,
})
export class TabMenuComponent implements OnInit{
  // @Input() itemList: {label: string}[] = [];
  // @Output() activeItemChange = new EventEmitter<MenuItem>();
  //
  // items: MenuItem[] | undefined;
  //
  // activeItem: MenuItem | undefined;
  //
  // ngOnInit() {
  //   this.items = this.itemList.map(item => ({
  //     ...item,
  //     command: (event) => {
  //       // Call the method to handle tab change when a tab is clicked
  //       this.onTabChange(item);
  //     }
  //   }));
  //
  //   // Check if itemList has at least one item and set it as active
  //   if (this.items.length > 0) {
  //     this.activeItem = this.items[0];
  //     this.activeItemChange.emit(this.activeItem); // Emit the initial active item
  //   }
  // }
  //
  // onTabChange(item: MenuItem): void {
  //   this.activeItem = item;
  //   this.activeItemChange.emit(this.activeItem); // Emit the active item change
  // }
  @Input() items: MenuItem[] = [];

  activeItem: MenuItem | undefined; // Holds the currently active tab item

  ngOnInit(): void {
    if (this.items.length) {
      this.activeItem = this.items[0]; // Set the first item as active by default
    }
  }
}
