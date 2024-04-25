import { Component, Input, ViewEncapsulation } from '@angular/core';
import { FilterGroupModel } from './filter-sidebar.component.model';

@Component({
  selector: 'owe-filter-sidebar',
  templateUrl: './filter-sidebar.component.html',
  styleUrl: './filter-sidebar.component.scss',
  encapsulation: ViewEncapsulation.None,
})
export class FilterSidebarComponent {
  @Input() filterGroups: FilterGroupModel[] = [];

  activeGroups = [] as number[];

  ngOnChanges() {
    this.activeGroups = this.filterGroups.map((_, i) => i);
  }

  dropdownVisible = false;
  toggleShowDropdown() {
    this.dropdownVisible = !this.dropdownVisible;
  }

  @Input() changeFilter = () => {};
}
