import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  SidebarClickHandler,
  SidebarComponentModel,
  SidebarOptionModel,
} from './sidebar.component.model';

@Component({
  selector: 'owe-sidebar',
  templateUrl: './sidebar.component.html',
  styleUrl: './sidebar.component.scss',
})
export class SidebarComponent {
  @Input() sidebar: SidebarComponentModel = {} as SidebarComponentModel;

  dropdownVisible = false;
  selectOption(id: number) {
    console.log('sidebar', this.onSelect.toString());
    this.sidebar.activeOption = id;
    this.onSelect(id);
    this.dropdownVisible = false;
  }

  @Input() onSelect: SidebarClickHandler = (_) => {};

  toggleShowDropdown() {
    this.dropdownVisible = !this.dropdownVisible;
  }
}
