import { Action, Selector, State, StateContext, StateToken } from '@ngxs/store';
import { Injectable } from '@angular/core';
import * as FragranceActions from './where-sold.actions';
import { tap } from 'rxjs';
import { WhereSold } from '../../model/where-sold.model';
import { WhereSoldService } from '../../services/where-sold.service';

interface WhereSoldStateModel {
  whereSolds: WhereSold[];
}

const WHERE_TO_BUY_STATE_TOKEN = new StateToken<WhereSoldStateModel>(
  'whereSolds'
);

@State({
  name: WHERE_TO_BUY_STATE_TOKEN,
  defaults: {
    whereSolds: [] as WhereSold[],
  },
})
@Injectable()
export class WhereSoldState {
  constructor(private whereSoldService: WhereSoldService) {}

  @Selector([WhereSoldState])
  static whereSolds(state: WhereSoldStateModel): WhereSold[] {
    return state.whereSolds;
  }

  @Action(FragranceActions.FetchAll)
  fetchAll(ctx: StateContext<WhereSoldStateModel>) {
    return this.whereSoldService.fetchWhereSold().pipe(
      tap((result) => {
        const state = ctx.getState();
        ctx.setState({
          ...state,
          whereSolds: result.data.map((x) => x.attributes),
        });
      })
    );
  }
}
