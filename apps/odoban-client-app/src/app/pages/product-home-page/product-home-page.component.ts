import { Component, ViewEncapsulation } from '@angular/core';
import { Select, Store } from '@ngxs/store';
import { FragranceState } from '../../store/fragrance/fragrance.state';
import { Observable } from 'rxjs';
import { Fragrance } from '../../model/fragrance.model';
import {
  CarouselComponentModel,
  CarouselOption,
  SliderMenuCardComponentModel,
  SliderMenuItem,
} from '@odoban-web-experience/odoban-ui-library';
import { DomSanitizer } from '@angular/platform-browser';
import * as FragranceActions from '../../store/fragrance/fragrance.actions';

@Component({
  selector: 'odoban-web-experience-product-home-page',
  templateUrl: './product-home-page.component.html',
  styleUrls: ['./product-home-page.component.scss'],
  encapsulation: ViewEncapsulation.None,
})
export class ProductHomePageComponent {
  cardDataList = [
    {
      imageUrl: 'assets/helpfulTipsImage 1.png',
      title: 'Card 1',
      description: 'Deoes Odoban Disinfectant kill Coronovirus',
    },
    {
      imageUrl: 'assets/helpfulTipsImage 2.png',
      title: 'Card 2',
      description: 'Deoes Odoban Disinfectant kill Coronovirus',
    },
    {
      imageUrl: 'assets/helpfulTipsImage 4.png',
      title: 'Card 1',
      description: 'Deoes Odoban Disinfectant kill Coronovirus',
    },
    {
      imageUrl: 'assets/helpfulTipsImage 3.png',
      title: 'Card 2',
      description: 'Deoes Odoban Disinfectant kill Coronovirus',
    },
    // Add more data as needed
  ];

  applications = [
    { imageUrl: 'assets/pet.png', title: 'Pet', link: 'www.google.com' },
    {
      imageUrl: 'assets/bathroom-button.png',
      title: 'Bathroom',
      link: 'www.google.com',
    },
    {
      imageUrl: 'assets/fire-button.png',
      title: 'Fire/Flood',
      link: 'www.google.com',
    },
    {
      imageUrl: 'assets/fabrics-button.png',
      title: 'Fabrics',
      link: 'www.google.com',
    },
    {
      imageUrl: 'assets/carpet-button.png',
      title: 'Carpet',
      link: 'www.google.com',
    },
    {
      imageUrl: 'assets/hard-floor-button.png',
      title: 'Hard Floor',
      link: 'www.google.com',
    },
    {
      imageUrl: 'assets/laundry-button.png',
      title: 'Laundry',
      link: 'www.google.com',
    },
    {
      imageUrl: 'assets/mold-button.png',
      title: 'Mold',
      link: 'www.google.com',
    },
    {
      imageUrl: 'assets/urine-odor-button.png',
      title: 'Urine Odor',
      link: 'www.google.com',
    },
    {
      imageUrl: 'assets/waste-button.png',
      title: 'Waste',
      link: 'www.google.com',
    },
  ];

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
          bannerPicture: fragrance.image?.data?.attributes?.url,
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

    this.sliderMenu = {
      menuItems: sliderMenuItems ?? [],
      productListTitle: 'Available Products',
    };
  }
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
}
