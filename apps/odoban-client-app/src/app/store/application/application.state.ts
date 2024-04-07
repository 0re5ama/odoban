import { Action, Selector, State, StateContext, StateToken } from '@ngxs/store';
import { Injectable } from '@angular/core';
import * as ApplicationActions from './application.actions';
import { Application } from '../../model/application.model';
import { ApplicationService } from '../../services/application.service';
import { tap } from 'rxjs';
import { ExclusionState } from '../exclusion/exclusion.state';
import { SortState } from '../sort/sort.state';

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

  @Selector([ExclusionState.excludedApplicationIds, SortState.sortedApplicationIds])
  static applications(
    state: ApplicationStateModel,
    excludedApplicationIds: number[],
    sortedApplicationIds: number[]
  ): Application[] {
    return state.applications.filter((application) => {
      return !excludedApplicationIds.includes(application.applicationId);
    }).sort((a, b) => {
      const indexA = sortedApplicationIds.indexOf(a.applicationId);
      const indexB = sortedApplicationIds.indexOf(b.applicationId);

      if (indexA !== -1 && indexB !== -1) {
        return indexA - indexB;
      }
      else if (indexA !== -1) {
        return -1;
      } else if (indexB !== -1) {
        return 1;
      } else {
        return 0;
      }
    });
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
