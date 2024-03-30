import { Component } from '@angular/core';
import {
  CarouselComponentModel,
  CarouselOption,
  SliderMenuCardComponentModel,
  SliderMenuItem,
  TitleTextCardComponentModel,
} from '@odoban-web-experience/odoban-ui-library';
import { InfoBannerModel } from '../../shared/components/info-banner/info-banner.model';
import { Select, Store } from '@ngxs/store';
import * as FragranceActions from '../../store/fragrance/fragrance.actions';
import { FragranceState } from '../../store/fragrance/fragrance.state';
import { Observable } from 'rxjs';
import { Fragrance } from '../../model/fragrance.model';
import { DomSanitizer } from '@angular/platform-browser';

@Component({
  standalone: false,
  selector: 'odoban-web-experience-home-page',
  templateUrl: './home-page.component.html',
  styleUrls: ['./home-page.component.scss'],
})
export class HomePageComponent {
  carouselOptions: CarouselComponentModel = {
    carouselOption: CarouselOption.PRODUCT_CARD,
    cards: [
      {
        imageUrl: '',
        title: 'Product A',
      },
      {
        imageUrl:
          'http://2.bp.blogspot.com/-YXli7ZMOgVY/WBl_P5ervcI/AAAAAAAAA1g/vSXn_ZU6OZ4Bi45uEgoXfn64TsLfxVz7wCK4B/s1600/SPRAY-BOTTLE.png',
        title: 'Product B',
      },
      {
        imageUrl:
          'http://2.bp.blogspot.com/-YXli7ZMOgVY/WBl_P5ervcI/AAAAAAAAA1g/vSXn_ZU6OZ4Bi45uEgoXfn64TsLfxVz7wCK4B/s1600/SPRAY-BOTTLE.png',
        title: 'Product C',
      },
      {
        imageUrl:
          'http://2.bp.blogspot.com/-YXli7ZMOgVY/WBl_P5ervcI/AAAAAAAAA1g/vSXn_ZU6OZ4Bi45uEgoXfn64TsLfxVz7wCK4B/s1600/SPRAY-BOTTLE.png',
        title: 'Product D',
      },
      {
        imageUrl:
          'http://2.bp.blogspot.com/-YXli7ZMOgVY/WBl_P5ervcI/AAAAAAAAA1g/vSXn_ZU6OZ4Bi45uEgoXfn64TsLfxVz7wCK4B/s1600/SPRAY-BOTTLE.png',
        title: 'Product E',
      },
      {
        imageUrl:
          'http://2.bp.blogspot.com/-YXli7ZMOgVY/WBl_P5ervcI/AAAAAAAAA1g/vSXn_ZU6OZ4Bi45uEgoXfn64TsLfxVz7wCK4B/s1600/SPRAY-BOTTLE.png',
        title: 'Product F',
      },
      {
        imageUrl:
          'http://2.bp.blogspot.com/-YXli7ZMOgVY/WBl_P5ervcI/AAAAAAAAA1g/vSXn_ZU6OZ4Bi45uEgoXfn64TsLfxVz7wCK4B/s1600/SPRAY-BOTTLE.png',
        title: 'Product G',
      },
      {
        imageUrl:
          'http://2.bp.blogspot.com/-YXli7ZMOgVY/WBl_P5ervcI/AAAAAAAAA1g/vSXn_ZU6OZ4Bi45uEgoXfn64TsLfxVz7wCK4B/s1600/SPRAY-BOTTLE.png',
        title: 'Product H',
      },
      {
        imageUrl:
          'http://2.bp.blogspot.com/-YXli7ZMOgVY/WBl_P5ervcI/AAAAAAAAA1g/vSXn_ZU6OZ4Bi45uEgoXfn64TsLfxVz7wCK4B/s1600/SPRAY-BOTTLE.png',
        title: 'Product I',
      },
    ],
  };

  carouselImage: CarouselComponentModel = {
    carouselOption: CarouselOption.IMAGE_CARD,
    images: [
      {
        image: 'assets/walmart.png',
      },
      {
        image: 'assets/home-depot.png',
      },
      {
        image: 'assets/sams-club.png',
      },
      {
        image: 'assets/ace-hardware.png',
      },
      {
        image: 'assets/dollar-general.png',
      },
    ],
  };

  titleTextCard: TitleTextCardComponentModel = {
    title: 'Lavender Scents',
    text: [
      'The aroma of eucalyptus is described as fresh, clean, and invigorating, with hints of mint and citrus. It is a well-known fragrance that is often associated with promoting wellness and clarity.',
      'When used in air freshener products, eucalyptus can create a refreshing and energizing atmosphere in the surrounding environment. The scent of eucalyptus is believed to have numerous benefits, including promoting respiratory health, relieving stress, and improving mental focus.',
    ],
    bgImageUrl: 'assets/lavender-card-background.jpeg',
    bgColor: '#601C87',
    fontColor: '#ffffff',
  };

  infoBannerContent: InfoBannerModel = {
    title: 'FRESHNESS FOR ALL',
    description: [
      "We're serious about freshness. That's why we make the best, American-made cleaners, disinfectants and odor eliminators on the market.",
      'As an independently-owned company, we take great pride in what we make. Every OdoBan product is backed by our 100% Satisfaction Guarantee.',
    ],
    buttonText: 'Our Products',
    productImageUrl: 'assets/info-banner.png',
    bgColor: '#4CAF50',
    titleColor: '#368D42FF',
    descriptionColor: '#626262',
    mobileDescription: [
      'The OdoBan® brand of products is recognized worldwide as a leading solution for odor elimination and disinfecting.',
    ],
  };

  // @ts-ignore
  @Select(FragranceState.fragrances) fragrances$: Observable<Fragrance[]>;

  sliderMenu: SliderMenuCardComponentModel = {
    menuItems: [],
  };

  constructor(private store: Store, private sanitizer: DomSanitizer) {
    this.initData();
    this.setData();
  }

  initData() {
    this.store.dispatch(new FragranceActions.FetchAll());
  }

  setData() {
    this.fragrances$.subscribe((fragrances: Fragrance[]) => {
      this.setDataForFragrancesCard(fragrances);
    });
  }

  setDataForFragrancesCard(fragrances: Fragrance[]) {
    const sliderMenuItems: SliderMenuItem[] = fragrances.map(
      (fragrance: Fragrance) => {
        const sliderMenuItem: SliderMenuItem = {
          id: fragrance.fragranceId,
          label: fragrance.name,
          description: this.sanitizer.bypassSecurityTrustHtml(
            fragrance.description ?? ''
          ),
          bannerPicture: fragrance.image.data.attributes.url,
          categories: [
            {
              id: '',
              imageUrl: 'https://picsum.photos/200',
            },
            {
              id: '',
              imageUrl: 'https://picsum.photos/200',
            },
            {
              id: '',
              imageUrl: 'https://picsum.photos/200',
            },
          ],
        };
        return sliderMenuItem;
      }
    );

    this.sliderMenu = {
      menuItems: sliderMenuItems,
      productListTitle: 'Available Products',
    };
  }
}
