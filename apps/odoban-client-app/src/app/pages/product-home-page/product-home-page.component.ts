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
import * as ProductHomePageActions from '../../store/product-home-page/product-home-page.actions';
import * as ApplicationActions from '../../store/application/application.actions';
import * as FragranceActions from '../../store/fragrance/fragrance.actions';
import { ProductHomePageState } from '../../store/product-home-page/product-home-page.state';
import { ProductHomePage } from '../../model/product-home-page.model';
import { Application } from '../../model/application.model';
import { ApplicationState } from '../../store/application/application.state';
import { ImageSize } from 'libs/odoban-ui-library/src/lib/image/image.model';

@Component({
  selector: 'odoban-web-experience-product-home-page',
  templateUrl: './product-home-page.component.html',
  styleUrls: ['./product-home-page.component.scss'],
  encapsulation: ViewEncapsulation.None,
})
export class ProductHomePageComponent {
  @Select(ProductHomePageState.productHomePage)
  // @ts-ignore
  productHomePage$: Observable<ProductHomePage>;
  // @ts-ignore
  @Select(ApplicationState.applications) applications$: Observable<
    Application[]
  >;

  productHomePage = {} as ProductHomePage;
  applications = [] as Application[];

  readonly ImageSize = ImageSize;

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
    this.store.dispatch(new ProductHomePageActions.FetchAll());
    this.store.dispatch(new ApplicationActions.FetchAll());
    this.store.dispatch(new FragranceActions.FetchAll());
  }

  setData() {
    this.fragrances$.subscribe((fragrances: Fragrance[]) => {
      this.setDataForFragrancesCard(fragrances);
    });

    this.productHomePage$.subscribe((productHomePage: ProductHomePage) => {
      this.productHomePage = productHomePage;
    });

    this.applications$.subscribe((applications: Application[]) => {
      this.applications = applications.filter(
        (x) => x.icon.data && x.products.data.length > 0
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
    cards: [],
  };
}
