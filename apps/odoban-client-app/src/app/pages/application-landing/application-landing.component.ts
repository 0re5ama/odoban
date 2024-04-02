import { Component } from '@angular/core';
import { CarouselComponentModel, CarouselOption } from '@odoban-web-experience/odoban-ui-library';
import { Select, Store } from '@ngxs/store';
import { Observable } from 'rxjs';
import { ExclusionState } from '../../store/exclusion/exclusion.state';
import { DomSanitizer } from '@angular/platform-browser';
import * as ExclusionActions from '../../store/exclusion/exclusion.actions';
import { ExclusionService } from '../../services/exclusion.service';

@Component({
  selector: 'odoban-web-experience-application-landing',
  templateUrl: './application-landing.component.html',
  styleUrl: './application-landing.component.scss'
})
export class ApplicationLandingComponent {
  applications = [
    {
      imageUrl: 'assets/application-1.png',
      title: 'Pet',
      link: 'www.google.com'
    },
    {
      imageUrl: 'assets/application-2.png',
      title: 'Bathroom',
      link: 'www.google.com'
    },
    {
      imageUrl: 'assets/application-3.png',
      title: 'Fire/Flood',
      link: 'www.google.com'
    },
    {
      imageUrl: 'assets/application-4.png',
      title: 'Fabrics',
      link: 'www.google.com'
    },
    {
      imageUrl: 'assets/application-5.png',
      title: 'Carpet',
      link: 'www.google.com'
    },
    {
      imageUrl: 'assets/application-4.png',
      title: 'Hard Floor',
      link: 'www.google.com'
    },
    {
      imageUrl: 'assets/application-3.png',
      title: 'Laundry',
      link: 'www.google.com'
    },
    {
      imageUrl: 'assets/application-2.png',
      title: 'Mold',
      link: 'www.google.com'
    },
    {
      imageUrl: 'assets/application-1.png',
      title: 'Urine Odor',
      link: 'www.google.com'
    },
    {
      imageUrl: 'assets/application-3.png',
      title: 'Waste',
      link: 'www.google.com'
    }
  ];

  carouselOptions: CarouselComponentModel = {
    carouselOption: CarouselOption.PRODUCT_CARD,
    cards: [
      {
        imageUrl: '',
        title: 'Product A'
      },
      {
        imageUrl:
          'http://2.bp.blogspot.com/-YXli7ZMOgVY/WBl_P5ervcI/AAAAAAAAA1g/vSXn_ZU6OZ4Bi45uEgoXfn64TsLfxVz7wCK4B/s1600/SPRAY-BOTTLE.png',
        title: 'Product B'
      },
      {
        imageUrl:
          'http://2.bp.blogspot.com/-YXli7ZMOgVY/WBl_P5ervcI/AAAAAAAAA1g/vSXn_ZU6OZ4Bi45uEgoXfn64TsLfxVz7wCK4B/s1600/SPRAY-BOTTLE.png',
        title: 'Product C'
      },
      {
        imageUrl:
          'http://2.bp.blogspot.com/-YXli7ZMOgVY/WBl_P5ervcI/AAAAAAAAA1g/vSXn_ZU6OZ4Bi45uEgoXfn64TsLfxVz7wCK4B/s1600/SPRAY-BOTTLE.png',
        title: 'Product D'
      },
      {
        imageUrl:
          'http://2.bp.blogspot.com/-YXli7ZMOgVY/WBl_P5ervcI/AAAAAAAAA1g/vSXn_ZU6OZ4Bi45uEgoXfn64TsLfxVz7wCK4B/s1600/SPRAY-BOTTLE.png',
        title: 'Product E'
      },
      {
        imageUrl:
          'http://2.bp.blogspot.com/-YXli7ZMOgVY/WBl_P5ervcI/AAAAAAAAA1g/vSXn_ZU6OZ4Bi45uEgoXfn64TsLfxVz7wCK4B/s1600/SPRAY-BOTTLE.png',
        title: 'Product F'
      },
      {
        imageUrl:
          'http://2.bp.blogspot.com/-YXli7ZMOgVY/WBl_P5ervcI/AAAAAAAAA1g/vSXn_ZU6OZ4Bi45uEgoXfn64TsLfxVz7wCK4B/s1600/SPRAY-BOTTLE.png',
        title: 'Product G'
      },
      {
        imageUrl:
          'http://2.bp.blogspot.com/-YXli7ZMOgVY/WBl_P5ervcI/AAAAAAAAA1g/vSXn_ZU6OZ4Bi45uEgoXfn64TsLfxVz7wCK4B/s1600/SPRAY-BOTTLE.png',
        title: 'Product H'
      },
      {
        imageUrl:
          'http://2.bp.blogspot.com/-YXli7ZMOgVY/WBl_P5ervcI/AAAAAAAAA1g/vSXn_ZU6OZ4Bi45uEgoXfn64TsLfxVz7wCK4B/s1600/SPRAY-BOTTLE.png',
        title: 'Product I'
      }
    ]
  };

  // @ts-ignore
  @Select(ExclusionState.excludedFragranceIds) excludedFragranceIds$: Observable<number[]>;

  excludedFragrances = [] as number[];

  constructor(private store: Store,
              private sanitizer: DomSanitizer,
              private exclusionService: ExclusionService) {
    this.initData();
    this.setData();
  }

  initData() {
    this.store.dispatch(new ExclusionActions.FetchAll());
  }

  setData() {
    this.excludedFragranceIds$.subscribe((fragrances: number[]) => {
      this.excludedFragrances = fragrances;
    });
  }

  onClick() {
    console.log(this.excludedFragrances);
  }
}


