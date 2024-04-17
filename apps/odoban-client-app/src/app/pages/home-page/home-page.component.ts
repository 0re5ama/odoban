import { Component, ViewEncapsulation } from '@angular/core';
import {
  CarouselComponentModel,
  CarouselOption,
  SliderFooter,
  SliderMenuCardComponentModel,
  SliderMenuItem,
  TitleTextCardComponentModel,
} from '@odoban-web-experience/odoban-ui-library';
import { InfoBannerModel } from '../../shared/components/info-banner/info-banner.model';
import { Select, Store } from '@ngxs/store';
import * as FragranceActions from '../../store/fragrance/fragrance.actions';
import { FragranceState } from '../../store/fragrance/fragrance.state';
import { Observable, combineLatest } from 'rxjs';
import { Fragrance } from '../../model/fragrance.model';
import { DomSanitizer } from '@angular/platform-browser';

import * as HomeActions from '../../store/home/home.actions';
import { HomeState } from '../../store/home/home.state';
import { Home } from '../../model/home.model';
import { ImageSize } from 'libs/odoban-ui-library/src/lib/image/image.model';
import { CategoryState } from '../../store/category/category.state';
import { InfoCoupleCardsComponentModel } from 'libs/odoban-ui-library/src/lib/info-couple-cards/info-couple-cards.component.model';
import { PostCategoryModel } from '../../model/blog.model';
import {
  TabCardComponentModel,
  TabItem,
} from 'libs/odoban-ui-library/src/lib/tab-card/tab-card.component.model';

@Component({
  standalone: false,
  selector: 'odoban-web-experience-home-page',
  templateUrl: './home-page.component.html',
  styleUrls: ['./home-page.component.scss'],
  encapsulation: ViewEncapsulation.None,
})
export class HomePageComponent {
  readonly SliderFooter = SliderFooter;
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
    text: '<p>The aroma of eucalyptus is described as fresh, clean, and invigorating, with hints of mint and citrus. It is a well-known fragrance that is often associated with promoting wellness and clarity.</p><p>When used in air freshener products, eucalyptus can create a refreshing and energizing atmosphere in the surrounding environment. The scent of eucalyptus is believed to have numerous benefits, including promoting respiratory health, relieving stress, and improving mental focus.</p>',
    bgImageUrl: 'assets/lavender-card-background.jpeg',
    bgColor: '#601C87',
    fontColor: '#ffffff',
  };

  infoBannerContent = {} as InfoBannerModel;

  // @ts-ignore
  @Select(FragranceState.fragrances) fragrances$: Observable<Fragrance[]>;
  // @ts-ignore
  @Select(HomeState.home) home$: Observable<Home>;
  // @ts-ignore
  @Select(CategoryState.categories) categories$: Observable<Category[]>;
  home = {} as Home;
  readonly ImageSize = ImageSize;
  sliderMenu: SliderMenuCardComponentModel = {
    menuItems: [],
  };
  tabMenu: TabCardComponentModel = {
    menuItems: [],
  };

  coupleCard = {} as InfoCoupleCardsComponentModel;
  constructor(private store: Store, private sanitizer: DomSanitizer) {
    this.initData();
    this.setData();
  }

  initData() {
    this.store.dispatch(new HomeActions.FetchAll());
  }

  setData() {
    this.fragrances$.subscribe((fragrances: Fragrance[]) => {
      this.setDataForFragrancesCard(fragrances);
    });
    this.home$.subscribe((home: Home) => {
      this.home = home;
      this.infoBannerContent = {
        title: home.headerBannerTitle,
        description: home.headerBannerDescription,
        productImage: home.headerBannerImage,
        buttonText: home.headerBannerButtonLabel,
        bgColor: '#4CAF50',
        titleColor: '#368D42FF',
        descriptionColor: '#626262',
      };
      this.coupleCard = {
        title: home.coupleCardTitle,
        description: home.coupleCardDescription,
        buttonLabel: home.coupleCardButtonLabel,
        image: home.coupleCardImage,
      };
      this.cardDataList = home.blog.postCategories.data.map(
        (x) => x.attributes
      );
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
          bannerPicture: fragrance.image,
          products: fragrance.products.data.map((product) => {
            return {
              productId: product.id,
              productImage:
                product.attributes.productImage.data.attributes.formats
                  .thumbnail.url,
              productTitle: product.attributes.title,
            };
          }),
        };
        return sliderMenuItem;
      }
    );

    const tabMenuItems: TabItem[] = fragrances.map((fragrance: Fragrance) => {
      const tabMenuItem: TabItem = {
        id: fragrance.fragranceId,
        label: fragrance.name,
        description: this.sanitizer.bypassSecurityTrustHtml(
          fragrance.description ?? ''
        ),
        blogs: fragrance.products.data.map((product) => {
          return {
            blogId: product.id,
            blogImage:
              product.attributes.productImage.data.attributes.formats.thumbnail
                .url,
            blogTitle: product.attributes.title,
          };
        }),
      };
      return tabMenuItem;
    });

    this.sliderMenu = {
      menuItems: sliderMenuItems ?? [],
      productListTitle: 'Available Products',
    };

    this.tabMenu = {
      menuItems: tabMenuItems ?? [],
      blogListTitle: 'Available Products',
    };
  }

  ngOnInit(): void {
    combineLatest([this.categories$, this.home$]).subscribe(
      ([categories, home]) => {
        if (!home || !categories || categories.length == 0) return;
        let cards = [
          {
            title: home.productSlider
              ? home.productSlider.allProductsLabel
              : '',
            imageUrl: home.productSlider
              ? home.productSlider.allProductsImage.data.attributes.formats
                  .thumbnail.url
              : '',
          },
        ];
        categories.forEach((cat) => {
          cards.push({
            title: cat.name,
            imageUrl:
              cat.categoryImage?.data?.attributes?.formats?.thumbnail?.url ??
              '',
          });
        });
        this.carouselOptions.cards = cards;
      }
    );
  }
  cardDataList = [] as PostCategoryModel[];
}
