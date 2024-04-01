import { Action, Selector, State, StateContext, StateToken } from '@ngxs/store';
import { Injectable } from '@angular/core';
import * as FragranceActions from './about.actions';
import { tap } from 'rxjs';
import { About } from '../../model/about.model';
import { AboutService } from '../../services/about.service';

interface AboutStateModel {
  about: About;
}

const ABOUT_STATE_TOKEN = new StateToken<AboutStateModel>('about');

@State({
  name: ABOUT_STATE_TOKEN,
  defaults: {
    about: {} as About,
  },
})
@Injectable()
export class AboutState {
  constructor(private aboutService: AboutService) {}

  @Selector([AboutState])
  static about(state: AboutStateModel): About {
    return state.about;
  }

  @Action(FragranceActions.FetchAll)
  fetchAll(ctx: StateContext<AboutStateModel>) {
    return this.aboutService.fetchAbout().pipe(
      tap((result) => {
        const state = ctx.getState();
        ctx.setState({
          ...state,
          about: result.data.attributes,
        });
      })
    );
  }
}
