import { Action, Selector, State, StateContext, StateToken } from '@ngxs/store';
import { Injectable } from '@angular/core';
import * as FragranceActions from './odobandit.actions';
import { tap } from 'rxjs';
import { OdoBandit } from '../../model/odobandit.model';
import { OdoBanditService } from '../../services/odobandit.service';

interface OdoBanditStateModel {
  odobandit: OdoBandit;
}

const odobandit_STATE_TOKEN = new StateToken<OdoBanditStateModel>('odobandit');

@State({
  name: odobandit_STATE_TOKEN,
  defaults: {
    odobandit: {} as OdoBandit,
  },
})
@Injectable()
export class OdoBanditState {
  constructor(private odobanditService: OdoBanditService) {}

  @Selector([OdoBanditState])
  static odobandit(state: OdoBanditStateModel): OdoBandit {
    return state.odobandit;
  }

  @Action(FragranceActions.FetchAll)
  fetchAll(ctx: StateContext<OdoBanditStateModel>) {
    return this.odobanditService.fetchOdoBandit().pipe(
      tap((result) => {
        const state = ctx.getState();
        ctx.setState({
          ...state,
          odobandit: result.data.attributes,
        });
      })
    );
  }
}
