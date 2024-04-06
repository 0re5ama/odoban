import { Action, Selector, State, StateContext, StateToken } from '@ngxs/store';
import { Injectable } from '@angular/core';
import * as ApplicationLandingActions from './application-landing.actions';
import { tap } from 'rxjs';
import { ApplicationLanding } from '../../model/application-landing.model';
import { ApplicationLandingService } from '../../services/application-landing.service';

interface ApplicationLandingStateModel {
  applicationLanding: ApplicationLanding;
}

const APPLICATION_LANDING_STATE_TOKEN =
  new StateToken<ApplicationLandingStateModel>('applicationLanding');

@State({
  name: APPLICATION_LANDING_STATE_TOKEN,
  defaults: {
    applicationLanding: {} as ApplicationLanding,
  },
})
@Injectable()
export class ApplicationLandingState {
  constructor(private applicationLandingService: ApplicationLandingService) {}

  @Selector([ApplicationLandingState])
  static applicationLanding(
    state: ApplicationLandingStateModel
  ): ApplicationLanding {
    return state.applicationLanding;
  }

  @Action(ApplicationLandingActions.FetchAll)
  fetchAll(ctx: StateContext<ApplicationLandingStateModel>) {
    return this.applicationLandingService.fetchApplicationLanding().pipe(
      tap((result) => {
        const state = ctx.getState();
        ctx.setState({
          ...state,
          applicationLanding: result.data.attributes,
        });
      })
    );
  }
}
