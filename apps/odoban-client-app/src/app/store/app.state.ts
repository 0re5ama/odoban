import { Injectable } from '@angular/core';
import { State, StateToken } from '@ngxs/store';
import { FragranceState } from './fragrance/fragrance.state';
import { ContactState } from './contact/contact.state';
import { CommunityState } from './community/community.state';
import { ExclusionState } from './exclusion/exclusion.state';
import { OdoBanditState } from './odobandit/odobandit.state';
import { OdoShowState } from './odoshow/odoshow.state';
import { ScentState } from './scent/scent.state';
import { FAQState } from './faq/faq.state';
import { AboutState } from './about/about.state';
import { WhereToBuyState } from './where-to-buy/where-to-buy.state';
import { WhereSoldState } from './where-sold/where-sold.state';

interface AppStateModel {
  loading: boolean;
}

const APP_STATE_TOKEN = new StateToken<AppStateModel>('app');

@State<AppStateModel>({
  name: APP_STATE_TOKEN,
  defaults: {
    loading: true,
  },
  children: [
    FragranceState,
    ContactState,
    CommunityState,
    OdoBanditState,
    OdoShowState,
    ScentState,
    FAQState,
    AboutState,
    WhereToBuyState,
    WhereSoldState,
    ExclusionState,
  ],
})
@Injectable()
export class AppState {}
