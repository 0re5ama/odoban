import {
  Action,
  Selector,
  State,
  StateContext,
  StateToken,
  Store,
} from '@ngxs/store';
import { Injectable } from '@angular/core';
import * as AllProductPageActions from './all-product-page.actions';
import { SelectedFilters } from 'libs/odoban-ui-library/src/lib/filter-sidebar/filter-sidebar.component.model';

interface AllProductPageStateModel {
  selectedFilters: SelectedFilters;
}

const ALL_PRODUCT_PAGE_STATE_TOKEN = new StateToken<AllProductPageStateModel>(
  'allProductPage'
);

@State({
  name: ALL_PRODUCT_PAGE_STATE_TOKEN,
  defaults: {
    selectedFilters: {
      labels: [],
      cats: [],
      scents: [],
      applications: [],
      types: [],
      benefits: [],
    },
  },
})
@Injectable()
export class AllProductPageState {
  constructor() {}

  @Selector([AllProductPageState])
  static selectedFilters(state: AllProductPageStateModel): SelectedFilters {
    return state.selectedFilters;
  }

  @Action(AllProductPageActions.SetFilter)
  setFilter(
    ctx: StateContext<AllProductPageStateModel>,
    action: AllProductPageActions.SetFilter
  ) {
    const state = ctx.getState();
    ctx.setState({
      ...state,
      selectedFilters: action.selectedFilter,
    });
  }
}
