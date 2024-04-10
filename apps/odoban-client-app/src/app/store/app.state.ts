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
import { FooterState } from './footer/footer.state';
import { AboutState } from './about/about.state';
import { WhereToBuyState } from './where-to-buy/where-to-buy.state';
import { WhereSoldState } from './where-sold/where-sold.state';
import { SortState } from './sort/sort.state';
import { ApplicationState } from './application/application.state';
import { ApplicationPageState } from './application-page/application-page.state';
import { ScentLandingState } from './scent-landing/scent-landing.state';
import { LabelState } from './label/label.state';
import { TypeState } from './type/type.state';
import { ProductBenefitState } from './product-benefit/product-benefit.state';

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
    FooterState,
    AboutState,
    WhereToBuyState,
    WhereSoldState,
    ExclusionState,
    SortState,
    ApplicationState,
    ApplicationPageState,
    ScentLandingState,
    LabelState,
    TypeState,
    ProductBenefitState,
  ],
})
@Injectable()
export class AppState {}
