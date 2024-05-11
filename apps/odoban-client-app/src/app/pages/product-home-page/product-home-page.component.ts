import { Component, ViewEncapsulation } from '@angular/core';
import { Select, Store } from '@ngxs/store';
import { FragranceState } from '../../store/fragrance/fragrance.state';
import { Observable, combineLatest } from 'rxjs';
import { Fragrance } from '../../model/fragrance.model';
import {
  CarouselComponentModel,
  CarouselOption,
  ProductCardComponentModel,
  SliderFooter,
  SliderMenuCardComponentModel,
  SliderMenuItem,
} from '@odoban-web-experience/odoban-ui-library';
import { DomSanitizer } from '@angular/platform-browser';
import * as ProductHomePageActions from '../../store/product-home-page/product-home-page.actions';
import { ProductHomePageState } from '../../store/product-home-page/product-home-page.state';
import { ProductHomePage } from '../../model/product-home-page.model';
import { Application } from '../../model/application.model';
import { ApplicationState } from '../../store/application/application.state';
import { ImageSize } from 'libs/odoban-ui-library/src/lib/image/image.model';
import { CategoryState } from '../../store/category/category.state';
import { Category } from '../../model/category.model';
import { BlogModel, Post } from '../../model/blog.model';
import { Router } from '@angular/router';
import { BlogState } from '../../store/blog/blog.state';

@Component({
  selector: 'odoban-web-experience-product-home-page',
  templateUrl: './product-home-page.component.html',
  styleUrls: ['./product-home-page.component.scss'],
  encapsulation: ViewEncapsulation.None,
})
export class ProductHomePageComponent {
  readonly SliderFooter = SliderFooter;
  @Select(ProductHomePageState.productHomePage)
  // @ts-ignore
  productHomePage$: Observable<ProductHomePage>;
  // @ts-ignore
  @Select(ApplicationState.applications) applications$: Observable<
    Application[]
  >;
  // @ts-ignore
  @Select(BlogState.posts) posts$: Observable<Post[]>;

  productHomePage = { blog: {} as BlogModel } as ProductHomePage;
  applications = [] as Application[];
  posts = [] as Post[];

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
  @Select(CategoryState.categories) categories$: Observable<Category[]>;
  // @ts-ignore
  @Select(FragranceState.fragrances) fragrances$: Observable<Fragrance[]>;

  sliderMenu: SliderMenuCardComponentModel = {
    menuItems: [],
  };

  constructor(
    private store: Store,
    private sanitizer: DomSanitizer,
    private router: Router
  ) {
    this.initData();
    this.setData();
  }

  initData() {
    this.store.dispatch(new ProductHomePageActions.FetchAll());
  }

  setData() {
    this.fragrances$.subscribe((fragrances: Fragrance[]) => {
      this.setDataForFragrancesCard(fragrances);
    });

    this.productHomePage$.subscribe((productHomePage: ProductHomePage) => {
      this.productHomePage = productHomePage;
    });

    this.posts$.subscribe((posts: Post[]) => {
      this.posts = posts.slice(0, 4);
    });

    this.applications$.subscribe((applications: Application[]) => {
      this.applications = applications
        .filter((x) => x.icon.data && x.products.data.length > 0)
        .slice(0, 10);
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
          link: ['/scents', fragrance.fragranceId],
        };
        return sliderMenuItem;
      }
    );

    this.sliderMenu = {
      menuItems: sliderMenuItems ?? [],
      productListTitle: '',
    };
  }
  carouselOptions: CarouselComponentModel = {
    carouselOption: CarouselOption.PRODUCT_CARD,
    cards: [],
  };

  ngOnInit(): void {
    combineLatest([this.categories$, this.productHomePage$]).subscribe(
      ([categories, productHomePage]) => {
        if (!categories || categories.length == 0) return;
        const cards: ProductCardComponentModel[] = [
          {
            title: productHomePage.productSlider
              ? productHomePage.productSlider.allProductsLabel
              : '',
            imageUrl: productHomePage.productSlider
              ? productHomePage.productSlider.allProductsImage.data.attributes
                  .formats.thumbnail.url
              : '',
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

  gotoScent(id: number): void {
    this.router.navigate(['scents', id]);
  }
}
