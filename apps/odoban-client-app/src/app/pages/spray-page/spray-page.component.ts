import { Component, ViewEncapsulation } from '@angular/core';
import {
  CarouselOption,
  CarouselComponentModel,
} from '@odoban-web-experience/odoban-ui-library';
import { InfoBannerModel } from '../../shared/components/info-banner/info-banner.model';
import { ApplicationState } from '../../store/application/application.state';
import { Select, Store } from '@ngxs/store';
import { Application } from '../../model/application.model';
import { Observable } from 'rxjs';
import * as CategoryPageActions from '../../store/category-page/category-page.actions';
import { CategoryPage } from '../../model/category-page.model';
import { CategoryState } from '../../store/category/category.state';
import { CategoryPageState } from '../../store/category-page/category-page.state';
import { Category } from '../../model/category.model';
import { ActivatedRoute, Router } from '@angular/router';
import { Product } from '../../model/product.model';
import { ProductImageCard } from 'libs/odoban-ui-library/src/lib/product-image-card/product-image-card.model';

@Component({
  selector: 'odoban-web-experience-spray-page',
  templateUrl: './spray-page.component.html',
  styleUrl: './spray-page.component.scss',
  encapsulation: ViewEncapsulation.None,
})
export class SprayPageComponent {
  // @ts-ignore
  @Select(ApplicationState.applications) applications$: Observable<
    Application[]
  >;

  // @ts-ignore
  @Select(CategoryState.categories) categories$: Observable<Category[]>;

  @Select(CategoryPageState.categoryPage)
  // @ts-ignore
  categoryPage$: Observable<CategoryPage>;

  applications = [] as string[];
  category = {} as Category;
  categoryPage = {} as CategoryPage;
  families = [] as ProductImageCard[];

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private store: Store
  ) {
    this.initData();
    this.setData();
  }

  initData() {
    this.store.dispatch(new CategoryPageActions.FetchAll());
  }

  setData() {
    const categoryId = this.route.snapshot.paramMap.get('id');
    this.categoryPage$.subscribe((categoryPage: CategoryPage) => {
      this.categoryPage = categoryPage;
    });

    this.categories$.subscribe((categories: Category[]) => {
      this.category =
        categories.find((x) => x.categoryId === +(categoryId || 0)) ??
        ({} as Category);
      console.log('familllll', this.category);
      this.families = [
        ...[
          ...new Set(
            this.category.products?.data.map((y) => y.attributes.familyCode)
          ),
        ].map((fam) => ({
          familyCode: fam,
          selectedIndex: 0,
          products: this.category.products?.data
            .filter((prod) => prod.attributes.familyCode === fam)
            .map((prod) => prod.attributes)
            .slice(0, 4),
        })),
        ...this.category.products?.data
          .filter((prod) => !prod.attributes.familyCode)
          .map((p) => ({
            familyCode: '',
            selectedIndex: 0,
            products: [p.attributes],
          })),
      ];
      console.log('familllll', this.families);
    });

    this.applications$.subscribe((applications: Application[]) => {
      this.applications = applications
        .filter((x) => x.icon.data && x.products.data.length > 0)
        .map((app) => app.name);
    });
  }

  infoBannerContent: InfoBannerModel = {
    title: 'Easy to use Spray ',
    description: [
      'Our easy-to-use spray air freshener is a product that is designed to quickly and easily freshen up the air in a room or other enclosed space. Typically, it comes in a canister or spray bottle that can be activated with the press of a button or trigger, releasing a fine mist or spray of scented liquid into the air. ',
      'On an air freshener website, the description of an easy-to-use spray might highlight its convenience and simplicity of use. It might emphasize that the product is perfect for busy individuals who want to freshen up their home or workspace quickly and easily, without having to fuss with complicated or time-consuming products.',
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
