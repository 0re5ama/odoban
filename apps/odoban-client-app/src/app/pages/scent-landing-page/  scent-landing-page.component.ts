import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  CarouselComponentModel,
  CarouselOption,
} from '@odoban-web-experience/odoban-ui-library';
import { Select, Store } from '@ngxs/store';
import { Fragrance } from '../../model/fragrance.model';
import * as FragranceActions from '../../store/fragrance/fragrance.actions';
import { FragranceState } from '../../store/fragrance/fragrance.state';

@Component({
  selector: 'odoban-web-experience---scent-landing-page',
  templateUrl: './  scent-landing-page.component.html',
  styleUrl: './  scent-landing-page.component.scss',
})
export class ScentLandingPageComponent {
  // @ts-ignore
  @Select(FragranceState.fragrances) fragrances$: Observable<Fragrance[]>;
  fragrances = [] as Fragrance[];
  constructor(private store: Store) {
    this.initData();
    this.setData();
  }
  initData() {
    this.store.dispatch(new FragranceActions.FetchAll());
  }

  setData() {
    this.fragrances$.subscribe((fragrances: Fragrance[]) => {
      this.fragrances = fragrances;
    });
  }

  applications = [
    {
      imageUrl: 'assets/scent-1.png',
      title: 'Pet Stuff',
      link: 'www.google.com',
    },
    {
      imageUrl: 'assets/scent-2.png',
      title: 'Bathroom',
      link: 'www.google.com',
      bgColor: 'rgb(0, 110, 177)',
    },
    {
      imageUrl: 'assets/scent-3.png',
      title: 'Fire/Flood',
      link: 'www.google.com',
      bgColor: 'rgb(144, 53, 171)',
    },
    {
      imageUrl: 'assets/scent-4.png',
      title: 'Fabrics',
      link: 'www.google.com',
      bgColor: 'rgb(0, 137, 135)',
    },
    {
      imageUrl: 'assets/scent-5.png',
      title: 'Carpet',
      link: 'www.google.com',
      bgColor: 'rgb(0, 122, 158)',
    },

    {
      imageUrl: 'assets/scent-2.png',
      title: 'Bathroom',
      link: 'www.google.com',
      bgColor: 'rgb(0, 110, 177)',
    },
    {
      imageUrl: 'assets/scent-3.png',
      title: 'Fire/Flood',
      link: 'www.google.com',
      bgColor: 'rgb(144, 53, 171)',
    },
    {
      imageUrl: 'assets/scent-1.png',
      title: 'Pet Stuff',
      link: 'www.google.com',
    },
  ];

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
