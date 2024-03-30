import { Action, Selector, State, StateContext, StateToken } from '@ngxs/store';
import { Injectable } from '@angular/core';
import * as FragranceActions from './odoshow.actions';
import { tap } from 'rxjs';
import { OdoShow } from '../../model/odoshow.model';
import { OdoShowService } from '../../services/odoshow.service';

interface OdoShowStateModel {
  odoShow: OdoShow;
}

const ODOSHOW_STATE_TOKEN = new StateToken<OdoShowStateModel>('odoShow');

@State({
  name: ODOSHOW_STATE_TOKEN,
  defaults: {
    odoShow: {} as OdoShow,
  },
})
@Injectable()
export class OdoShowState {
  constructor(private odoShowService: OdoShowService) {}

  @Selector([OdoShowState])
  static odoShow(state: OdoShowStateModel): OdoShow {
    return state.odoShow;
  }

  @Action(FragranceActions.FetchAll)
  fetchAll(ctx: StateContext<OdoShowStateModel>) {
    return this.odoShowService.fetchOdoShow().pipe(
      tap((result) => {
        const state = ctx.getState();
        ctx.setState({
          ...state,
          odoShow: result.data.attributes,
        });
      })
    );
  }
}
