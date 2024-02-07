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
import { NgOptimizedImage } from '@angular/common';
import { FooterComponent } from './shared/components/footer/footer.component';
import { InfoBannerComponent } from './shared/components/info-banner/info-banner.component';
import { OurStoryComponent } from './pages/our-story/our-story.component';
import { WhereToBuyComponent } from './pages/where-to-buy/where-to-buy.component';
import { SecondaryBannerComponent } from './shared/components/secondary-banner/secondary-banner.component';
import { ProductPageComponent } from './pages/product-page/product-page.component';
import { HelpfulTipsAndTricksComponent } from './shared/components/helpful-tips-and-tricks/helpful-tips-and-tricks.component';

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
    HelpfulTipsAndTricksComponent,
  ],
  imports: [
    BrowserModule,
    RouterModule,
    AppRoutingModule,
    NgxsModule.forRoot([]),
    NgxsLoggerPluginModule.forRoot(),
    NgxsReduxDevtoolsPluginModule.forRoot(),
    NgxsRouterPluginModule.forRoot(),
    OdobanUiLibraryModule,
    NgOptimizedImage,
  ],
  bootstrap: [AppComponent],
})
export class AppModule {}
