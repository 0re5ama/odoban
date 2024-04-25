import { SelectedFilters } from 'libs/odoban-ui-library/src/lib/filter-sidebar/filter-sidebar.component.model';

export class SetFilter {
  static readonly type = '[Filter] Set';
  selectedFilter: SelectedFilters = {} as SelectedFilters;

  constructor(selectedFilter: SelectedFilters) {
    this.selectedFilter = selectedFilter;
  }
}
