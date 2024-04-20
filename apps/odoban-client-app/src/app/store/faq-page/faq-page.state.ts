import { Action, Selector, State, StateContext, StateToken } from '@ngxs/store';
import { Injectable } from '@angular/core';
import * as FaqPageActions from './faq-page.actions';
import { tap } from 'rxjs';
import { FaqPage } from '../../model/faq-page.model';
import { FaqPageService } from '../../services/faq-page.service';

interface FaqPageStateModel {
  faqPage: FaqPage;
}

const FAQ_PAGE_STATE_TOKEN = new StateToken<FaqPageStateModel>('faqPage');

@State({
  name: FAQ_PAGE_STATE_TOKEN,
  defaults: {
    faqPage: {} as FaqPage,
  },
})
@Injectable()
export class FaqPageState {
  constructor(private faqPageService: FaqPageService) {}

  @Selector([FaqPageState])
  static faqPage(state: FaqPageStateModel): FaqPage {
    return state.faqPage;
  }

  @Action(FaqPageActions.FetchAll)
  fetchAll(ctx: StateContext<FaqPageStateModel>) {
    return this.faqPageService.fetchFaqPage().pipe(
      tap((result) => {
        const state = ctx.getState();
        ctx.setState({
          ...state,
          faqPage: result.data.attributes,
        });
      })
    );
  }
}
