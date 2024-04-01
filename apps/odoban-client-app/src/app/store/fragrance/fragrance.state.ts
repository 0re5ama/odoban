import { Action, Selector, State, StateContext, StateToken } from '@ngxs/store';
import { Injectable } from '@angular/core';
import * as FragranceActions from './fragrance.actions';
import { Fragrance } from '../../model/fragrance.model';
import { FragranceService } from '../../services/fragrance.service';
import { tap } from 'rxjs';

interface FragranceStateModel {
  fragrances: Fragrance[];
}

const FRAGRANCE_STATE_TOKEN = new StateToken<FragranceStateModel>('fragrance');

@State({
  name: FRAGRANCE_STATE_TOKEN,
  defaults: {
    fragrances: [],
  },
})
@Injectable()
export class FragranceState {
  constructor(private fragranceService: FragranceService) {}

  @Selector([FragranceState])
  static fragrances(state: FragranceStateModel): Fragrance[] {
    return state.fragrances;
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
