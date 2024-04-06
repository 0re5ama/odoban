import { Action, Selector, State, StateContext, StateToken } from '@ngxs/store';
import { Injectable } from '@angular/core';
import * as ExclusionActions from './exclusion.actions';
import { ExclusionService } from '../../services/exclusion.service';
import { tap } from 'rxjs';

export interface ExclusionStateModel {
  fragranceIds: number[];
  categoryIds: number[];
}

const EXCLUSION_STATE_TOKEN = new StateToken<ExclusionStateModel>('exclusion');

@State<ExclusionStateModel>({
  name: EXCLUSION_STATE_TOKEN,
  defaults: {
    fragranceIds: [],
    categoryIds: [],
  },
})
@Injectable()
export class ExclusionState {
  constructor(private exclusionService: ExclusionService) {}

  @Selector([ExclusionState])
  static excludedCategoryIds(state: ExclusionStateModel): number[] {
    return state.categoryIds;
  }

  @Selector([ExclusionState])
  static excludedFragranceIds(state: ExclusionStateModel): number[] {
    return state.fragranceIds;
  }

  @Action(ExclusionActions.FetchAll)
  fetchAll(ctx: StateContext<ExclusionStateModel>) {
    return this.exclusionService.fetchExclusion().pipe(
      tap((result) => {
        ctx.patchState({
          fragranceIds: result.data.attributes.fragrances.data.map(
            (fragrance) => fragrance.id
          ),
          categoryIds: result.data.attributes.mainCategories.data.map(
            (cat) => cat.id
          ),
        });
      })
    );
  }
}
