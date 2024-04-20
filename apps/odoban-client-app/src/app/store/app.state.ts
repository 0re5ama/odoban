import { Injectable } from '@angular/core';
import { State, StateToken } from '@ngxs/store';
import { FragranceState } from './fragrance/fragrance.state';
import { ContactState } from './contact/contact.state';
import { CommunityState } from './community/community.state';
import { ExclusionState } from './exclusion/exclusion.state';
import { OdoBanditState } from './odobandit/odobandit.state';
import { OdoShowState } from './odoshow/odoshow.state';
import { ScentState } from './scent/scent.state';
import { FaqPageState } from './faq-page/faq-page.state';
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
import { CategoryState } from './category/category.state';
import { ProductState } from './product/product.state';
import { ProductHomePageState } from './product-home-page/product-home-page.state';
import { ApplicationLandingState } from './application-landing/application-landing.state';
import { BlogPageState } from './blog-page/blog-page.state';
import { CategoryPageState } from './category-page/category-page.state';
import { HeaderState } from './header/header.state';
import { HomeState } from './home/home.state';
import { BlogState } from './blog/blog.state';
import { FaqState } from './faq/faq.state';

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
    CategoryState,
    ApplicationState,
    ProductState,
    ContactState,
    CommunityState,
    ProductHomePageState,
    OdoBanditState,
    OdoShowState,
    ScentLandingState,
    ApplicationLandingState,
    ScentState,
    ApplicationPageState,
    BlogPageState,
    CategoryPageState,
    FaqPageState,
    AboutState,
    WhereToBuyState,
    HeaderState,
    FooterState,
    WhereSoldState,
    ExclusionState,
    SortState,
    LabelState,
    TypeState,
    ProductBenefitState,
    HomeState,
    BlogState,
    FaqState,
  ],
})
@Injectable()
export class AppState {}
