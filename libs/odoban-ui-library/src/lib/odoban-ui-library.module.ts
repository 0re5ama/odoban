import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { ButtonModule } from 'primeng/button';
import { SearchBarComponent } from './search-bar/search-bar.component';
import { InputTextModule } from 'primeng/inputtext';
import { StyleClassModule } from 'primeng/styleclass';
import { ButtonComponent } from './button/button.component';
import { ProductCardComponent } from './product-card/product-card.component';
import { CarouselComponent } from './carousel/carousel.component';
import { CarouselModule } from 'primeng/carousel';
import { CardModule } from 'primeng/card';
import { InfoCoupleCardsComponent } from './info-couple-cards/info-couple-cards.component';
import { TitleTextCardComponent } from './title-text-card/title-text-card.component';
import { SliderMenuCardComponent } from './slider-menu-card/slider-menu-card.component';
import { TabMenuModule } from 'primeng/tabmenu';
import { DividerModule } from 'primeng/divider';
import { NewsletterComponent } from './newsletter/newsletter.component';
import { PhotoBannerComponent } from './photo-banner/photo-banner.component';
import { ImageCardComponent } from './image-card/image-card.component';
import { AccordionComponent } from './accordion/accordion.component';
import { AccordionModule } from 'primeng/accordion';

@NgModule({
  imports: [
    CommonModule,
    BrowserAnimationsModule,
    ButtonModule,
    InputTextModule,
    StyleClassModule,
    CarouselModule,
    CardModule,
    TabMenuModule,
    DividerModule,
    AccordionModule
  ],
  declarations: [
    SearchBarComponent,
    ButtonComponent,
    ProductCardComponent,
    CarouselComponent,
    InfoCoupleCardsComponent,
    TitleTextCardComponent,
    SliderMenuCardComponent,
    NewsletterComponent,
    PhotoBannerComponent,
    ImageCardComponent,
    AccordionComponent,
  ],
  exports: [
    SearchBarComponent,
    ButtonComponent,
    ProductCardComponent,
    CarouselComponent,
    InfoCoupleCardsComponent,
    TitleTextCardComponent,
    SliderMenuCardComponent,
    NewsletterComponent,
    PhotoBannerComponent,
    AccordionComponent
  ]
})
export class OdobanUiLibraryModule {}
