import { Component, OnInit, ViewEncapsulation } from '@angular/core';
import { ProductService } from '../../services/product.service';
import { ActivatedRoute, Router } from '@angular/router';
import { Observable, combineLatest } from 'rxjs';
import {
  CarouselComponentModel,
  CarouselOption,
} from '@odoban-web-experience/odoban-ui-library';
import { Select, Store } from '@ngxs/store';
import * as ProductPageActions from '../../store/product-page/product-page.actions';
import { ProductPageState } from '../../store/product-page/product-page.state';
import { ProductPage } from '../../model/product-page.model';
import { CategoryState } from '../../store/category/category.state';
import { Category } from '../../model/category.model';
import { Product } from '../../model/product.model';
import { Fragrance } from '../../model/fragrance.model';
import { ImageSize } from 'libs/odoban-ui-library/src/lib/image/image.model';

@Component({
  selector: 'odoban-web-experience-product-page',
  templateUrl: './product-page.component.html',
  styleUrls: ['./product-page.component.scss'],
  encapsulation: ViewEncapsulation.None,
})
export class ProductPageComponent implements OnInit {
  product = {} as Product | undefined;
  scents = [] as Fragrance[];
  selectedScent = {} as Product;
  rating = 0;

  readonly ImageSize = ImageSize;

  carouselOptions: CarouselComponentModel = {
    carouselOption: CarouselOption.PRODUCT_CARD,
    cards: [],
  };

  // @ts-ignore
  @Select(ProductPageState.productPage) productPage$: Observable<ProductPage>;
  // @ts-ignore
  @Select(CategoryState.categories) categories$: Observable<Category[]>;

  productPage = {} as ProductPage;

  constructor(
    private productService: ProductService,
    private route: ActivatedRoute,
    private router: Router,
    private store: Store
  ) {
    this.initData();
    this.setData();
  }

  initData() {
    this.store.dispatch(new ProductPageActions.FetchAll());
  }

  setData() {
    this.productPage$.subscribe((productPage: ProductPage) => {
      this.productPage = productPage;
    });
  }

  ngOnInit(): void {
    combineLatest([this.route.params, this.route.queryParams]).subscribe(
      ([params, queryParams]) => {
        const productId = params['id'];
        const scentLabel = queryParams['scent'];
        this.loadProduct(productId, scentLabel);
      }
    );

    combineLatest([this.categories$, this.productPage$]).subscribe(
      ([categories, productPage]) => {
        if (!categories || categories.length == 0) return;
        let cards = [
          {
            title: productPage.productSlider.allProductsLabel,
            imageUrl:
              productPage.productSlider.allProductsImage.data.attributes.formats
                .thumbnail.url,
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

  loadProduct(productId: number, scentLabel?: string): void {
    this.productService.getProductById(productId).subscribe((product) => {
      this.product = product;
      /*
      if (this.product) {
        this.selectedScent =
          this.product.scents.find((scent) => scent.label === scentLabel) ||
          this.product.scents[0];
      }
      */
    });
  }

  selectScent(scent: Product): void {
    this.selectedScent = scent;
    this.router.navigate([], {
      relativeTo: this.route,
      queryParams: { scent: scent.title },
      queryParamsHandling: 'merge',
    });
  }
}
