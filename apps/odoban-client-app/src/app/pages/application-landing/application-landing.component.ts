import { Component } from '@angular/core';
import {
  CarouselComponentModel,
  CarouselOption,
} from '@odoban-web-experience/odoban-ui-library';
import { Application } from '../../model/application.model';
import { ApplicationState } from '../../store/application/application.state';
import { Observable, combineLatest } from 'rxjs';
import { Select, Store } from '@ngxs/store';
import * as ApplicationActions from '../../store/application/application.actions';
import * as CategoryActions from '../../store/category/category.actions';
import * as ApplicationLandingActions from '../../store/application-landing/application-landing.actions';
import { ImageSize } from 'libs/odoban-ui-library/src/lib/image/image.model';
import { ApplicationLandingState } from '../../store/application-landing/application-landing.state';
import { ApplicationLanding } from '../../model/application-landing.model';
import { CategoryState } from '../../store/category/category.state';
import { Category } from '../../model/category.model';

@Component({
  selector: 'odoban-web-experience-application-landing',
  templateUrl: './application-landing.component.html',
  styleUrl: './application-landing.component.scss',
})
export class ApplicationLandingComponent {
  // @ts-ignore
  @Select(CategoryState.categories) categories$: Observable<Category[]>;
  // @ts-ignore
  @Select(ApplicationState.applications) applications$: Observable<
    Application[]
  >;

  @Select(ApplicationLandingState.applicationLanding)
  // @ts-ignore
  applicationLanding$: Observable<ApplicationLanding>;

  applications = [] as Application[];
  applicationLanding = {} as ApplicationLanding;

  readonly ImageSize = ImageSize;

  constructor(private store: Store) {
    this.initData();
    this.setData();
  }
  initData() {
    this.store.dispatch(new ApplicationLandingActions.FetchAll());
    this.store.dispatch(new ApplicationActions.FetchAll());
    this.store.dispatch(new CategoryActions.FetchAll());
  }

  setData() {
    this.applicationLanding$.subscribe(
      (applicationLanding: ApplicationLanding) => {
        this.applicationLanding = applicationLanding;
      }
    );

    this.applications$.subscribe((applications: Application[]) => {
      this.applications = applications.filter(
        (x) => x.icon.data && x.products.data.length > 0
      );
    });
  }

  carouselOptions: CarouselComponentModel = {
    carouselOption: CarouselOption.PRODUCT_CARD,
    cards: [],
  };

  ngOnInit(): void {
    combineLatest([this.categories$, this.applicationLanding$]).subscribe(
      ([categories, applicationLanding]) => {
        if (!categories || categories.length == 0) return;
        let cards = [
          {
            title: applicationLanding.productSlider.allProductsLabel,
            imageUrl:
              applicationLanding.productSlider.allProductsImage.data.attributes
                .formats.thumbnail.url,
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
}
