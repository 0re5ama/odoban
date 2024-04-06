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
