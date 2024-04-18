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
import { TabMenuComponent } from './tab-menu/tab-menu.component';
import { MegaMenuModule } from 'primeng/megamenu';
import { SidebarModule } from 'primeng/sidebar';
import { MegaMenuComponent } from './mega-menu/mega-menu.component';
import { RatingComponent } from './form/rating/rating.component';
import { RatingModule } from 'primeng/rating';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { IconsComponent } from './icons/icons.component';
import { DropdownModule } from 'primeng/dropdown';
import { InputBarComponent } from './input-bar/input-bar.component';
import { SidebarComponent } from './sidebar/sidebar.component';
import { FilterSidebarComponent } from './filter-sidebar/filter-sidebar.component';
import { PaginatorModule } from 'primeng/paginator';
import { FilterHeroComponent } from './filter-hero/filter-hero.component';
import { ProductImageCardComponent } from './product-image-card/product-image-card.component';
import { FormWizardComponent } from './form-wizard/form-wizard.component';
import { StepsModule } from 'primeng/steps';
import { ToastModule } from 'primeng/toast';
import { DialogModule } from 'primeng/dialog';
import { InputTextComponent } from './form/input-text/input-text.component';
import { InputTextAreaComponent } from './form/input-text-area/input-text-area.component';
import { InputTextareaModule } from 'primeng/inputtextarea';
import { ImageComponent } from './image/image.component';
import { TabCardComponent } from './tab-card/tab-card.component';
import { HelpfulTipsAndTricksComponent } from './helpful-tips-and-tricks/helpful-tips-and-tricks.component';

@NgModule({
  imports: [
    CommonModule,
    BrowserAnimationsModule,
    FormsModule,
    ReactiveFormsModule,
    ButtonModule,
    InputTextModule,
    StyleClassModule,
    CarouselModule,
    CardModule,
    TabMenuModule,
    DividerModule,
    AccordionModule,
    RatingModule,
    DropdownModule,
    MegaMenuModule,
    SidebarModule,
    PaginatorModule,
    StepsModule,
    ToastModule,
    InputTextModule,
    InputTextareaModule,
  ],
  declarations: [
    SearchBarComponent,
    ButtonComponent,
    ProductCardComponent,
    ProductImageCardComponent,
    CarouselComponent,
    InfoCoupleCardsComponent,
    TitleTextCardComponent,
    SliderMenuCardComponent,
    NewsletterComponent,
    PhotoBannerComponent,
    ImageCardComponent,
    AccordionComponent,
    TabMenuComponent,
    MegaMenuComponent,
    RatingComponent,
    IconsComponent,
    InputBarComponent,
    SidebarComponent,
    ImageComponent,
    FilterSidebarComponent,
    FilterHeroComponent,
    FormWizardComponent,
    InputTextComponent,
    InputTextAreaComponent,
    TabCardComponent,
    HelpfulTipsAndTricksComponent,
  ],
  exports: [
    SearchBarComponent,
    ButtonComponent,
    ProductCardComponent,
    ProductImageCardComponent,
    CarouselComponent,
    InfoCoupleCardsComponent,
    TitleTextCardComponent,
    SliderMenuCardComponent,
    NewsletterComponent,
    PhotoBannerComponent,
    AccordionComponent,
    TabMenuComponent,
    MegaMenuComponent,
    RatingComponent,
    InputBarComponent,
    SidebarComponent,
    ImageComponent,
    FilterSidebarComponent,
    FilterHeroComponent,
    ImageCardComponent,
    SidebarModule,
    MegaMenuModule,
    PaginatorModule,
    FormWizardComponent,
    DialogModule,
    InputTextComponent,
    InputTextAreaComponent,
    TabCardComponent,
    HelpfulTipsAndTricksComponent,
  ],
})
export class OdobanUiLibraryModule {}
