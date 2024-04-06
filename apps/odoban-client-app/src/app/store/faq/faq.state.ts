import { Action, Selector, State, StateContext, StateToken } from '@ngxs/store';
import { Injectable } from '@angular/core';
import * as FragranceActions from './faq.actions';
import { tap } from 'rxjs';
import { FAQ } from '../../model/faq.model';
import { FAQService } from '../../services/faq.service';

interface FAQStateModel {
  faq: FAQ;
}

const FAQ_STATE_TOKEN = new StateToken<FAQStateModel>('faq');

@State({
  name: FAQ_STATE_TOKEN,
  defaults: {
    faq: {} as FAQ,
  },
})
@Injectable()
export class FAQState {
  constructor(private faqService: FAQService) {}

  @Selector([FAQState])
  static faq(state: FAQStateModel): FAQ {
    return state.faq;
  }

  @Action(FragranceActions.FetchAll)
  fetchAll(ctx: StateContext<FAQStateModel>) {
    return this.faqService.fetchFAQ().pipe(
      tap((result) => {
        const state = ctx.getState();
        ctx.setState({
          ...state,
          faq: result.data.attributes,
        });
      })
    );
  }
}
