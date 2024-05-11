import { Component, OnInit, ViewEncapsulation } from '@angular/core';
import { ProductService } from '../../services/product.service';
import { ActivatedRoute, Router } from '@angular/router';
import { Observable, combineLatest } from 'rxjs';
import {
  CarouselComponentModel,
  CarouselOption,
  ProductCardComponentModel,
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
import { FragranceState } from '../../store/fragrance/fragrance.state';
import { Review } from '../../model/review.model';
import { BlogState } from '../../store/blog/blog.state';
import { Post } from '../../model/blog.model';

@Component({
  selector: 'odoban-web-experience-product-page',
  templateUrl: './product-page.component.html',
  styleUrls: ['./product-page.component.scss'],
  encapsulation: ViewEncapsulation.None,
})
export class ProductPageComponent implements OnInit {
  product = {} as Product | undefined;
  scents = [] as Fragrance[];
  selectedFrag = {} as Fragrance;
  rating = 0;
  reviews = [] as Review[];
  productId?: number;

  readonly ImageSize = ImageSize;

  carouselOptions: CarouselComponentModel = {
    carouselOption: CarouselOption.PRODUCT_CARD,
    cards: [],
  };

  // @ts-ignore
  @Select(ProductPageState.productPage) productPage$: Observable<ProductPage>;
  // @ts-ignore
  @Select(CategoryState.categories) categories$: Observable<Category[]>;
  // @ts-ignore
  @Select(FragranceState.fragrances) fragrances$: Observable<Fragrance[]>;
  // @ts-ignore
  @Select(BlogState.posts) posts$: Observable<Post[]>;

  productPage = {} as ProductPage;
  posts = [] as Post[];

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

    this.posts$.subscribe((posts: Post[]) => {
      this.posts = posts.slice(0, 4);
    });
  }

  ngOnInit(): void {
    combineLatest([this.route.params, this.route.queryParams]).subscribe(
      ([params, queryParams]) => {
        const productId = params['id'];
        this.productId = productId;
        const scentLabel = queryParams['scent'];
        this.loadProduct(productId, scentLabel);
      }
    );

    combineLatest([this.categories$, this.productPage$]).subscribe(
      ([categories, productPage]) => {
        if (!categories || categories.length == 0) return;
        const cards: ProductCardComponentModel[] = [
          {
            title: productPage.productSlider.allProductsLabel,
            imageUrl:
              productPage.productSlider.allProductsImage.data.attributes.formats
                .thumbnail.url,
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

  loadProduct(productId: number, scentLabel?: string): void {
    this.productService.getProductById(productId).subscribe((product) => {
      this.product = product;
      this.productService
        .getProductReviewById(productId)
        .subscribe((reviews) => {
          this.reviews = reviews || [];
          const sum = this.reviews.reduce(
            (acc, review) => acc + review.rating,
            0
          );
          this.rating = Math.ceil(sum / this.reviews.length);
        });
    });
  }

  selectScent(prod: Product): void {
    this.router.navigate(['products', prod.productId]);
  }
}
