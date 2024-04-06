import { Action, Selector, State, StateContext, StateToken } from '@ngxs/store';
import { Injectable } from '@angular/core';
import * as FragranceActions from './where-to-buy.actions';
import { tap } from 'rxjs';
import { WhereToBuy } from '../../model/where-to-buy.model';
import { WhereToBuyService } from '../../services/where-to-buy.service';

interface WhereToBuyStateModel {
  whereToBuy: WhereToBuy;
}

const WHERE_TO_BUY_STATE_TOKEN = new StateToken<WhereToBuyStateModel>(
  'whereToBuy'
);

@State({
  name: WHERE_TO_BUY_STATE_TOKEN,
  defaults: {
    whereToBuy: {} as WhereToBuy,
  },
})
@Injectable()
export class WhereToBuyState {
  constructor(private whereToBuyService: WhereToBuyService) {}

  @Selector([WhereToBuyState])
  static whereToBuy(state: WhereToBuyStateModel): WhereToBuy {
    return state.whereToBuy;
  }

  @Action(FragranceActions.FetchAll)
  fetchAll(ctx: StateContext<WhereToBuyStateModel>) {
    return this.whereToBuyService.fetchWhereToBuy().pipe(
      tap((result) => {
        const state = ctx.getState();
        ctx.setState({
          ...state,
          whereToBuy: result.data.attributes,
        });
      })
    );
  }
}
