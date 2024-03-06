import { Action, Selector, State, StateContext, StateToken } from '@ngxs/store';
import { Injectable } from '@angular/core';
import * as FragranceActions from './contact.actions';
import { tap } from 'rxjs';
import { Contact } from '../../model/contact.model';
import { ContactService } from '../../services/contact.service';

interface ContactStateModel {
  contact: Contact;
}

const CONTACT_STATE_TOKEN = new StateToken<ContactStateModel>('contact');

@State({
  name: CONTACT_STATE_TOKEN,
  defaults: {
    contact: {} as Contact,
  },
})
@Injectable()
export class ContactState {
  constructor(private contactService: ContactService) {}

  @Selector([ContactState])
  static contact(state: ContactStateModel): Contact {
    return state.contact;
  }

  @Action(FragranceActions.FetchAll)
  fetchAll(ctx: StateContext<ContactStateModel>) {
    return this.contactService.fetchContact().pipe(
      tap((result) => {
        const state = ctx.getState();
        ctx.setState({
          ...state,
          contact: result.data.attributes,
        });
      })
    );
  }
}
