import { Component, ViewEncapsulation } from '@angular/core';
import {
  CarouselOption,
  CarouselComponentModel,
  ProductCardComponentModel,
} from '@odoban-web-experience/odoban-ui-library';
import { InfoBannerModel } from '../../shared/components/info-banner/info-banner.model';
import { ApplicationState } from '../../store/application/application.state';
import { Select, Store } from '@ngxs/store';
import { Application } from '../../model/application.model';
import { Observable, combineLatest } from 'rxjs';
import * as CategoryPageActions from '../../store/category-page/category-page.actions';
import { CategoryPage } from '../../model/category-page.model';
import { CategoryState } from '../../store/category/category.state';
import { CategoryPageState } from '../../store/category-page/category-page.state';
import { Category } from '../../model/category.model';
import { ActivatedRoute, Router } from '@angular/router';
import { ProductImageCard } from 'libs/odoban-ui-library/src/lib/product-image-card/product-image-card.model';
import { HeroFilter } from 'libs/odoban-ui-library/src/lib/filter-hero/filter-hero.component.model';

@Component({
  selector: 'odoban-web-experience-category-page',
  templateUrl: './category-page.component.html',
  styleUrl: './category-page.component.scss',
  encapsulation: ViewEncapsulation.None,
})
export class CategoryPageComponent {
  // @ts-ignore
  @Select(ApplicationState.applications) applications$: Observable<
    Application[]
  >;

  // @ts-ignore
  @Select(CategoryState.categories) categories$: Observable<Category[]>;

  @Select(CategoryPageState.categoryPage)
  // @ts-ignore
  categoryPage$: Observable<CategoryPage>;

  applications = [] as HeroFilter[];
  categories = [] as Category[];
  category = {} as Category;
  categoryPage = {} as CategoryPage;
  families = [] as ProductImageCard[];
  dispFamilies = [] as ProductImageCard[];

  filter = () => {
    if (this.applications.filter((x) => x.selected).length == 0)
      this.dispFamilies = this.families;
    else
      this.dispFamilies = this.families
        .map((fam) => ({
          ...fam,
          selectedIndex: 0,
          products: fam.products.filter((p) =>
            p.applications?.data?.some((app) =>
              this.applications
                .filter((x) => x.selected)
                .map((a) => a.id)
                .includes(app.id)
            )
          ),
        }))
        .filter((x) => x.products.length);
  };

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
    this.categoryPage$.subscribe((categoryPage: CategoryPage) => {
      this.categoryPage = categoryPage;
    });

    this.applications$.subscribe((applications: Application[]) => {
      this.applications = applications
        .filter((x) => x.icon.data && x.products.data.length > 0)
        .map((app) => ({
          id: app.applicationId,
          label: app.name,
          selected: false,
        }));
    });
  }

  loadCat(categoryId: number, categories: Category[]) {
    const currCat =
      categories.find((x) => x.categoryId === +(categoryId || 0)) ??
      ({} as Category);

    this.category = currCat;

    if (!this.category) return;

    this.infoBannerContent = {
      title: currCat.pageBannerTitle,
      description: currCat.pageBannerDescription,
      productImage: currCat.categoryImage,
      bgColor: '#4CAF50',
      titleColor: '#368D42FF',
      descriptionColor: '#626262',
      mobileDescription: currCat.pageBannerDescription,
    };

    if (!this.category.products?.data)
      this.category.products = { id: 0, data: [] };

    this.families = [
      ...[
        ...new Set(
          this.category.products?.data.map((y) => y.attributes.familyCode)
        ),
      ]
        .filter((x) => x)
        .map((fam) => ({
          familyCode: fam,
          selectedIndex: 0,
          products: this.category.products?.data
            ?.filter((prod) => prod.attributes.familyCode === fam)
            .map((prod) => ({ ...prod.attributes, productId: prod.id }))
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
    this.dispFamilies = this.families;
  }

  infoBannerContent = {} as InfoBannerModel;

  carouselOptions: CarouselComponentModel = {
    carouselOption: CarouselOption.PRODUCT_CARD,
    cards: [],
  };

  ngOnInit(): void {
    combineLatest([this.route.params, this.categories$]).subscribe(
      ([params, categories]) => {
        const catId = params['id'];
        this.loadCat(catId, categories);
      }
    );

    combineLatest([this.categories$, this.categoryPage$]).subscribe(
      ([categories, categoryPage]) => {
        if (!categories || categories.length == 0) return;
        const cards: ProductCardComponentModel[] = [
          {
            title: categoryPage.productSlider.allProductsLabel,
            imageUrl:
              categoryPage.productSlider.allProductsImage.data.attributes
                .formats.thumbnail.url,
            link: ['all-products'],
          },
        ];
        categories.forEach((cat) => {
          cards.push({
            title: cat.name,
            imageUrl:
              cat.categoryImage?.data?.attributes?.formats?.thumbnail?.url ??
              '',
            link: ['categories', cat.categoryId],
          });
        });
        this.carouselOptions.cards = cards;
      }
    );
  }
}
