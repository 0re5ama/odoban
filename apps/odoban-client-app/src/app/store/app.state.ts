import { Injectable } from '@angular/core';
import { State, StateToken } from '@ngxs/store';
import { FragranceState } from './fragrance/fragrance.state';
import { ContactState } from './contact/contact.state';
import { CommunityState } from './community/community.state';

interface AppStateModel {
  loading: boolean;
}

const APP_STATE_TOKEN = new StateToken<AppStateModel>('app');

@State<AppStateModel>({
  name: APP_STATE_TOKEN,
  defaults: {
    loading: true,
  },
  children: [FragranceState, ContactState, CommunityState],
})
@Injectable()
export class AppState {}
