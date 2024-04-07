import { Action, Selector, State, StateContext, StateToken } from '@ngxs/store';
import { Injectable } from '@angular/core';
import * as SortActions from './sort.actions';
import { SortService } from '../../services/sort.service';
import { tap } from 'rxjs';
import { ExclusionStateModel } from '../exclusion/exclusion.state';

export interface SortStateModel {
  fragranceIds: number[];
  applicationIds: number[];
  labelIds: number[];
  typeIds: number[];
  productBenefitIds: number[];
  whereSoldIds: number[];
  categoryIds: number[];
}

const SORT_STATE_TOKEN = new StateToken<SortStateModel>('sort');

@State<SortStateModel>({
  name: SORT_STATE_TOKEN,
  defaults: {
    fragranceIds: [],
    applicationIds: [],
    labelIds: [],
    typeIds: [],
    productBenefitIds: [],
    whereSoldIds: [],
    categoryIds: [],
  },
})
@Injectable()
export class SortState {
  constructor(private sortService: SortService) {}

  @Selector([SortState])
  static sortedFragranceIds(state: SortStateModel): number[] {
    return state.fragranceIds;
  }

  @Selector([SortState])
  static sortedApplicationIds(state: SortStateModel): number[] {
    return state.applicationIds;
  }

  @Selector([SortState])
  static sortedLabelIds(state: SortStateModel): number[] {
    return state.labelIds;
  }

  @Selector([SortState])
  static sortedTypeIds(state: SortStateModel): number[] {
    return state.typeIds;
  }
  @Selector([SortState])
  static sortedProductBenefitIds(state: SortStateModel): number[] {
    return state.productBenefitIds;
  }

  @Selector([SortState])
  static sortedWhereSoldIds(state: SortStateModel): number[] {
    return state.whereSoldIds;
  }

  @Selector([SortState])
  static sortedCategoryIds(state: SortStateModel): number[] {
    return state.categoryIds;
  }

  @Action(SortActions.FetchAll)
  fetchAll(ctx: StateContext<SortStateModel>) {
    return this.sortService.fetchSort().pipe(
      tap((result) => {
        ctx.patchState({
          fragranceIds: result.data.attributes.fragrances.data.map(
            (fragrance) => fragrance.id
          ),
          applicationIds: result.data.attributes.applications.data.map(
            (application) => application.id
          ),
          labelIds: result.data.attributes.applications.data.map(
            (label) => label.id
          ),
          typeIds: result.data.attributes.applications.data.map(
            (type) => type.id
          ),
          productBenefitIds: result.data.attributes.applications.data.map(
            (productBenefit) => productBenefit.id
          ),
          whereSoldIds: result.data.attributes.applications.data.map(
            (whereSold) => whereSold.id
          ),
          categoryIds: result.data.attributes.mainCategories.data.map(
            (cat) => cat.id
          ),
        });
      })
    );
  }
}
