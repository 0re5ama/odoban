import { Action, Selector, State, StateContext, StateToken } from '@ngxs/store';
import { Injectable } from '@angular/core';
import * as FragranceActions from './scent.actions';
import { tap } from 'rxjs';
import { Scent } from '../../model/scent.model';
import { ScentService } from '../../services/scent.service';

interface ScentStateModel {
  scent: Scent;
}

const SCENT_STATE_TOKEN = new StateToken<ScentStateModel>('scent');

@State({
  name: SCENT_STATE_TOKEN,
  defaults: {
    scent: {} as Scent,
  },
})
@Injectable()
export class ScentState {
  constructor(private scentService: ScentService) {}

  @Selector([ScentState])
  static scent(state: ScentStateModel): Scent {
    return state.scent;
  }

  @Action(FragranceActions.FetchAll)
  fetchAll(ctx: StateContext<ScentStateModel>) {
    return this.scentService.fetchScent().pipe(
      tap((result) => {
        const state = ctx.getState();
        ctx.setState({
          ...state,
          scent: result.data.attributes,
        });
      })
    );
  }
}
