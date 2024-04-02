import { Action, Selector, State, StateContext, StateToken } from '@ngxs/store';
import { Injectable } from '@angular/core';
import * as ApplicationActions from './application.actions';
import { Application } from '../../model/application.model';
import { ApplicationService } from '../../services/application.service';
import { tap } from 'rxjs';

interface ApplicationStateModel {
  applications: Application[];
}

const APPLICATION_STATE_TOKEN = new StateToken<ApplicationStateModel>(
  'application'
);

@State({
  name: APPLICATION_STATE_TOKEN,
  defaults: {
    applications: [],
  },
})
@Injectable()
export class ApplicationState {
  constructor(private applicationService: ApplicationService) {}

  @Selector([ApplicationState])
  static applications(state: ApplicationStateModel): Application[] {
    return state.applications;
  }

  @Action(ApplicationActions.FetchAll)
  fetchAll(ctx: StateContext<ApplicationStateModel>) {
    return this.applicationService.fetchApplications().pipe(
      tap((result) => {
        const state = ctx.getState();
        ctx.setState({
          ...state,
          applications: result.data.map((applicationResponseModel) => ({
            ...applicationResponseModel.attributes,
            applicationId: applicationResponseModel.id,
          })),
        });
      })
    );
  }
}
