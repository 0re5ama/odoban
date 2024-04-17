import { Action, Selector, State, StateContext, StateToken } from '@ngxs/store';
import { Injectable } from '@angular/core';
import * as FragranceActions from './home.actions';
import { tap } from 'rxjs';
import { Home } from '../../model/home.model';
import { HomeService } from '../../services/home.service';

interface HomeStateModel {
  home: Home;
}

const HOME_STATE_TOKEN = new StateToken<HomeStateModel>('home');

@State({
  name: HOME_STATE_TOKEN,
  defaults: {
    home: {} as Home,
  },
})
@Injectable()
export class HomeState {
  constructor(private homeService: HomeService) {}

  @Selector([HomeState])
  static home(state: HomeStateModel): Home {
    return state.home;
  }

  @Action(FragranceActions.FetchAll)
  fetchAll(ctx: StateContext<HomeStateModel>) {
    return this.homeService.fetchHome().pipe(
      tap((result) => {
        const state = ctx.getState();
        ctx.setState({
          ...state,
          home: result.data.attributes,
        });
      })
    );
  }
}
