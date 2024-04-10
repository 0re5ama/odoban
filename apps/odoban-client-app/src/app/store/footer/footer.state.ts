import { Action, Selector, State, StateContext, StateToken } from '@ngxs/store';
import { Injectable } from '@angular/core';
// import * as FragranceActions from './footer.actions';
import { tap } from 'rxjs';
import { Footer } from '../../model/footer.model';
import { FooterService } from '../../services/footer.service';

interface FooterStateModel {
  footer: Footer;
}

const FOOTER_TOKEN = new StateToken<FooterStateModel>('footer');

@State({
  name: FOOTER_TOKEN,
  defaults: {
    footer: {} as Footer,
  },
})
@Injectable()
export class FooterState {
  constructor(private footerService: FooterService) {}

  @Selector([FooterState])
  static footer(state: FooterStateModel): Footer {
    return state.footer;
  }

  // @Action(FragranceActions.FetchAll)
  fetchAll(ctx: StateContext<FooterStateModel>) {
    return this.footerService.fetchFooter().pipe(
      tap((result) => {
        const state = ctx.getState();
        ctx.setState({
          ...state,
          footer: result.data.attributes,
        });
      })
    );
  }
}
