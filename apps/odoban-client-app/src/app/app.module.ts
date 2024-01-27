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
import { HeaderBannerComponent } from './shared/components/header-banner/header-banner.component';
import { CommunityPageComponent } from './pages/community-page/community-page.component';
import { OdoBanditsPageComponent } from './pages/odo-bandits-page/odo-bandits-page.component';
import { FaqPageComponent } from './pages/faq-page/faq-page.component';

@NgModule({
  declarations: [
    AppComponent,
    HomePageComponent,
    PageNotFoundComponent,
    HeaderComponent,
    FooterComponent,
    InfoBannerComponent,
    OurStoryComponent,
    HeaderBannerComponent,
    CommunityPageComponent,
    OdoBanditsPageComponent,
    FaqPageComponent,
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
