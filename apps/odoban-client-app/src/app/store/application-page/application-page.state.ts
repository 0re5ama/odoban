import { Action, Selector, State, StateContext, StateToken } from '@ngxs/store';
import { Injectable } from '@angular/core';
import * as ApplicationPageActions from './application-page.actions';
import { tap } from 'rxjs';
import { ApplicationPage } from '../../model/application-page.model';
import { ApplicationPageService } from '../../services/application-page.service';

interface ApplicationPageStateModel {
  applicationPage: ApplicationPage;
}

const APPLICATION_PAGE_STATE_TOKEN = new StateToken<ApplicationPageStateModel>(
  'applicationPage'
);

@State({
  name: APPLICATION_PAGE_STATE_TOKEN,
  defaults: {
    applicationPage: {} as ApplicationPage,
  },
})
@Injectable()
export class ApplicationPageState {
  constructor(private scentService: ApplicationPageService) {}

  @Selector([ApplicationPageState])
  static applicationPage(state: ApplicationPageStateModel): ApplicationPage {
    return state.applicationPage;
  }

  @Action(ApplicationPageActions.FetchAll)
  fetchAll(ctx: StateContext<ApplicationPageStateModel>) {
    return this.scentService.fetchApplicationPage().pipe(
      tap((result) => {
        const state = ctx.getState();
        ctx.setState({
          ...state,
          applicationPage: result.data.attributes,
        });
      })
    );
  }
}
