import { Action, Selector, State, StateContext, StateToken } from '@ngxs/store';
import { Injectable } from '@angular/core';
import * as FaqActions from './faq.actions';
import {Faq} from '../../model/faq.model'
import { tap } from 'rxjs';
import { FaqService } from '../../services/faq.service';

export interface FaqStateModel {
  faqs: Faq[];
}

const FAQ_STATE_TOKEN = new StateToken<FaqStateModel>('faq');

@State<FaqStateModel>({
  name: FAQ_STATE_TOKEN,
  defaults: {
    faqs: [],
  },
})
@Injectable()
export class FaqState {
  constructor(private faqService: FaqService) {}

  @Selector([FaqState])
  static faqs(state: FaqStateModel): Faq[] {
    return state.faqs;
  }

  @Action(FaqActions.FetchAll)
  fetchAll(ctx: StateContext<FaqStateModel>) {
    return this.faqService.fetchFaqs().pipe(
      tap((result) => {
        const state = ctx.getState();
        ctx.setState({
          ...state,
          faqs: result.data.map((faq) => ({
            ...faq.attributes,
            faqId: faq.id,
          })),
        });
      })
    );
  }
}
