import { Action, Selector, State, StateContext, StateToken } from '@ngxs/store';
import { Injectable } from '@angular/core';
import * as HeaderActions from './header.actions';
import { tap } from 'rxjs';
import { Header } from '../../model/header.model';
import { HeaderService } from '../../services/header.service';

interface HeaderStateModel {
  header: Header;
}

const HEADER_TOKEN = new StateToken<HeaderStateModel>('header');

@State({
  name: HEADER_TOKEN,
  defaults: {
    header: {} as Header,
  },
})
@Injectable()
export class HeaderState {
  constructor(private headerService: HeaderService) {}

  @Selector([HeaderState])
  static header(state: HeaderStateModel): Header {
    return state.header;
  }

  @Action(HeaderActions.FetchAll)
  fetchAll(ctx: StateContext<HeaderStateModel>) {
    return this.headerService.fetchHeader().pipe(
      tap((result) => {
        const state = ctx.getState();
        ctx.setState({
          ...state,
          header: result.data.attributes,
        });
      })
    );
  }
}
