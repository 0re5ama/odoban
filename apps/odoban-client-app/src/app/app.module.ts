import { NgxsModule } from '@ngxs/store';
import { NgxsLoggerPluginModule } from '@ngxs/logger-plugin';
import { NgModule } from '@angular/core';
import { NgxsReduxDevtoolsPluginModule } from '@ngxs/devtools-plugin';
import { NgxsRouterPluginModule } from '@ngxs/router-plugin';
import { AppComponent } from './app.component';
import { HomePageComponent } from './pages/home-page/home-page.component';
import { PageNotFoundComponent } from './pages/page-not-found/page-not-found.component';
import { AppRoutingModule } from './app-routing.module';
import { BrowserModule } from '@angular/platform-browser';
import { RouterModule } from '@angular/router';
import { OdobanUiLibraryModule } from '@odoban-web-experience/odoban-ui-library';
import { HeaderComponent } from './shared/components/header/header.component';
import { FooterComponent } from './shared/components/footer/footer.component';
import { InfoBannerComponent } from './shared/components/info-banner/info-banner.component';
import { OurStoryComponent } from './pages/our-story/our-story.component';
import { HeaderBannerComponent } from './shared/components/header-banner/header-banner.component';
import { CommunityPageComponent } from './pages/community-page/community-page.component';
import { OdoBanditsPageComponent } from './pages/odo-bandits-page/odo-bandits-page.component';
import { FaqPageComponent } from './pages/faq-page/faq-page.component';
import { OdoShowPageComponent } from './pages/odo-show-page/odo-show-page.component';
import { ProductDetailsTabMenuComponent } from './shared/components/product-details-tab-menu/product-details-tab-menu.component';
import { ProductPageComponent } from './pages/product-page/product-page.component';
import { YoutubeSectionComponent } from './shared/components/youtube-section/youtube-section.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { WhereToBuyComponent } from './pages/where-to-buy/where-to-buy.component';
import { SecondaryBannerComponent } from './shared/components/secondary-banner/secondary-banner.component';
import { ProductHomePageComponent } from './pages/product-home-page/product-home-page.component';
import { AppState } from './store/app.state';
import { environment } from '../environments/environment';
import { FragranceState } from './store/fragrance/fragrance.state';
import { HttpClientModule } from '@angular/common/http';
import { ProductDetailsAccordianMenuComponent } from './shared/components/product-details-accordian-menu/product-details-accordian-menu.component';
import { ProductReviewsComponent } from './shared/components/product-reviews/product-reviews.component';
import { ScentPageComponent } from './pages/scent-page/scent-page.component';
import { AllProductsPageComponent } from './pages/all-products-page/all-products-page.component';
import { CategoryPageComponent } from './pages/category-page/category-page.component';
import { ScentLandingPageComponent } from './pages/scent-landing-page/scent-landing-page.component';
import { ApplicationLandingComponent } from './pages/application-landing/application-landing.component';
import { BlogPageComponent } from './pages/blog-page/blog-page.component';
import { BlogDetailComponent } from './pages/blog-detail/blog-detail.component';
import { HelpfulTipsComponent } from './shared/components/helpful-tips/helpful-tips.component';
import { ContactUsComponent } from './pages/contact-us/contact-us.component';
import { ContactState } from './store/contact/contact.state';
import { CommunityState } from './store/community/community.state';
import { OdoBanditState } from './store/odobandit/odobandit.state';
import { OdoShowState } from './store/odoshow/odoshow.state';
import { FaqPageState } from './store/faq-page/faq-page.state';
import { WhereToBuyState } from './store/where-to-buy/where-to-buy.state';
import { RECAPTCHA_V3_SITE_KEY, RecaptchaV3Module } from 'ng-recaptcha';
import { AboutState } from './store/about/about.state';
import { WhereSoldState } from './store/where-sold/where-sold.state';
import { ScentState } from './store/scent/scent.state';
import { ReviewFormComponent } from './shared/components/product-reviews/review-form/review-form.component';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { RatingModule } from 'primeng/rating';
import { NewsletterComponent } from './shared/components/newsletter/newsletter.component';
import { ExclusionState } from './store/exclusion/exclusion.state';
import { ApplicationsPageComponent } from './pages/applications-page/applications-page.component';
import { ApplicationState } from './store/application/application.state';
import { ApplicationPageState } from './store/application-page/application-page.state';
import { ScentLandingState } from './store/scent-landing/scent-landing.state';
import { SortState } from './store/sort/sort.state';
import { LabelState } from './store/label/label.state';
import { TypeState } from './store/type/type.state';
import { ProductBenefitState } from './store/product-benefit/product-benefit.state';
import { ApplicationLandingState } from './store/application-landing/application-landing.state';
import { CategoryState } from './store/category/category.state';
import { ProductHomePageState } from './store/product-home-page/product-home-page.state';
import { CategoryPageState } from './store/category-page/category-page.state';
import { FooterState } from './store/footer/footer.state';
import { HeaderState } from './store/header/header.state';
import { ProductState } from './store/product/product.state';
import { HomeState } from './store/home/home.state';
import { BlogState } from './store/blog/blog.state';
import { BlogPageState } from './store/blog-page/blog-page.state';
import { FaqState } from './store/faq/faq.state';
import { ProductPageState } from './store/product-page/product-page.state';
import { SocialLinkState } from './store/social-link/social-link.state';
import { AllProductPageState } from './store/all-product-page/all-product-page.state';
import { SearchResultsComponent } from './pages/search-results/search-results.component';

@NgModule({
  declarations: [
    AppComponent,
    HomePageComponent,
    PageNotFoundComponent,
    HeaderComponent,
    FooterComponent,
    InfoBannerComponent,
    OurStoryComponent,
    WhereToBuyComponent,
    SecondaryBannerComponent,
    ProductPageComponent,
    HelpfulTipsComponent,
    HeaderBannerComponent,
    CommunityPageComponent,
    OdoBanditsPageComponent,
    FaqPageComponent,
    OdoShowPageComponent,
    ProductDetailsTabMenuComponent,
    ProductPageComponent,
    ScentPageComponent,
    ScentLandingPageComponent,
    ApplicationLandingComponent,
    ApplicationsPageComponent,
    CategoryPageComponent,
    AllProductsPageComponent,
    YoutubeSectionComponent,
    ProductHomePageComponent,
    ProductDetailsAccordianMenuComponent,
    ProductReviewsComponent,
    BlogPageComponent,
    BlogDetailComponent,
    ContactUsComponent,
    ReviewFormComponent,
    NewsletterComponent,
    SearchResultsComponent
  ],
  imports: [
    BrowserModule,
    FormsModule,
    ReactiveFormsModule,
    RouterModule,
    AppRoutingModule,
    HttpClientModule,
    NgxsModule.forRoot(
      [
        AppState,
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
        ProductPageState,
        AllProductPageState,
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
        SocialLinkState,
      ],
      {
        developmentMode: !environment.production,
      }
    ),
    NgxsLoggerPluginModule.forRoot(),
    NgxsReduxDevtoolsPluginModule.forRoot(),
    NgxsRouterPluginModule.forRoot(),
    OdobanUiLibraryModule,
    RecaptchaV3Module,
    ButtonModule,
    InputTextModule,
    RatingModule,
  ],
  bootstrap: [AppComponent],
  providers: [
    {
      provide: RECAPTCHA_V3_SITE_KEY,
      useValue: '6LfKLKgpAAAAAAT71OMrsapJJsnGzWwjeRN067f1',
    },
  ],
})
export class AppModule {}
