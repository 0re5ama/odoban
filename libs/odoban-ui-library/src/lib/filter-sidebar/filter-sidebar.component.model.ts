export interface FilterGroupModel {
  title: string;
  id: string; // could be int
  filters: FilterModel[];
}

export interface FilterModel {
  title: string;
  id: number;
  selected: boolean;
}

export interface SelectedFilters {
  labels: number[];
  cats: number[];
  scents: number[];
  applications: number[];
  types: number[];
  benefits: number[];
}
