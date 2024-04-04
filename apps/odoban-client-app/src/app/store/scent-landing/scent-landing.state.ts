import { Action, Selector, State, StateContext, StateToken } from '@ngxs/store';
import { Injectable } from '@angular/core';
import * as ScentLandingActions from './scent-landing.actions';
import { tap } from 'rxjs';
import { ScentLanding } from '../../model/scent-landing.model';
import { ScentLandingService } from '../../services/scent-landing.service';

interface ScentLandingStateModel {
  scentLanding: ScentLanding;
}

const SCENT_LANDING_STATE_TOKEN = new StateToken<ScentLandingStateModel>('scentLanding');

@State({
  name: SCENT_LANDING_STATE_TOKEN,
  defaults: {
    scentLanding: {} as ScentLanding,
  },
})
@Injectable()
export class ScentLandingState {
  constructor(private scentLandingService: ScentLandingService) {}

  @Selector([ScentLandingState])
  static scentLanding(state: ScentLandingStateModel): ScentLanding {
    return state.scentLanding;
  }

  @Action(ScentLandingActions.FetchAll)
  fetchAll(ctx: StateContext<ScentLandingStateModel>) {
    return this.scentLandingService.fetchScentLanding().pipe(
      tap((result) => {
        const state = ctx.getState();
        ctx.setState({
          ...state,
          scentLanding: result.data.attributes,
        });
      })
    );
  }
}
