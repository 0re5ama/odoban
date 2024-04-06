import { Action, Selector, State, StateContext, StateToken } from '@ngxs/store';
import { Injectable } from '@angular/core';
import * as FragranceActions from './fragrance.actions';
import { Fragrance } from '../../model/fragrance.model';
import { FragranceService } from '../../services/fragrance.service';
import { tap } from 'rxjs';
import { ExclusionState } from '../exclusion/exclusion.state';

interface FragranceStateModel {
  fragrances: Fragrance[];
}

const FRAGRANCE_STATE_TOKEN = new StateToken<FragranceStateModel>('fragrance');

@State<FragranceStateModel>({
  name: FRAGRANCE_STATE_TOKEN,
  defaults: {
    fragrances: [],
  },
})
@Injectable()
export class FragranceState {
  constructor(private fragranceService: FragranceService) {}

  @Selector([ExclusionState.excludedFragranceIds])
  static fragrances(
    state: FragranceStateModel,
    excludedFragranceIds: number[]
  ): Fragrance[] {
    return state.fragrances.filter((fragrance) => {
      console.log('excllll', excludedFragranceIds, fragrance);
      return !excludedFragranceIds.includes(fragrance.fragranceId);
    });
  }

  @Action(FragranceActions.FetchAll)
  fetchAll(ctx: StateContext<FragranceStateModel>) {
    return this.fragranceService.fetchFragrances().pipe(
      tap((result) => {
        const state = ctx.getState();
        ctx.setState({
          ...state,
          fragrances: result.data.map((fragranceResponseModel) => ({
            ...fragranceResponseModel.attributes,
            fragranceId: fragranceResponseModel.id,
          })),
        });
      })
    );
  }
}
