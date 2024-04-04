import { Component } from '@angular/core';
import {
  CarouselComponentModel,
  CarouselOption,
} from '@odoban-web-experience/odoban-ui-library';
import { Select, Store } from '@ngxs/store';
import { Fragrance } from '../../model/fragrance.model';
import * as FragranceActions from '../../store/fragrance/fragrance.actions';
import * as ScentLandingActions from '../../store/scent-landing/scent-landing.actions';
import { FragranceState } from '../../store/fragrance/fragrance.state';
import { ImageSize } from 'libs/odoban-ui-library/src/lib/image/image.model';
import { ScentLanding } from '../../model/scent-landing.model';
import { ScentLandingState } from '../../store/scent-landing/scent-landing.state';
import { Observable } from 'rxjs';

@Component({
  selector: 'odoban-web-experience---scent-landing-page',
  templateUrl: './scent-landing-page.component.html',
  styleUrl: './scent-landing-page.component.scss',
})
export class ScentLandingPageComponent {
  @Select(FragranceState.fragrances)
  // @ts-ignore
  fragrances$: Observable<Fragrance[]>;
  @Select(ScentLandingState.scentLanding)
  // @ts-ignore
  scentLanding$: Observable<ScentLanding>;

  fragrances = [] as Fragrance[];
  scentLanding = {} as ScentLanding;
  readonly ImageSize = ImageSize;
  constructor(private store: Store) {
    this.initData();
    this.setData();
  }
  initData() {
    this.store.dispatch(new ScentLandingActions.FetchAll());
    this.store.dispatch(new FragranceActions.FetchAll());
  }

  setData() {
    this.scentLanding$.subscribe((scentLanding: ScentLanding) => {
      this.scentLanding = scentLanding;
      this.carouselOptions?.cards?.push({
        title: scentLanding.productSlider.allProductsLabel,
        imageUrl:
          scentLanding.productSlider.allProductsImage.data.attributes.formats
            .thumbnail.url,
      });
    });

    this.fragrances$.subscribe((fragrances: Fragrance[]) => {
      this.fragrances = fragrances.filter((x) => {
        return x.products.data && x.products.data.length && x.icon.data;
      });
    });
  }

  carouselOptions: CarouselComponentModel = {
    carouselOption: CarouselOption.PRODUCT_CARD,
    cards: [],
  };
}
