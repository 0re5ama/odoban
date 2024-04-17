import { Component, ViewEncapsulation } from '@angular/core';
import { ProductCardComponentModel } from '@odoban-web-experience/odoban-ui-library';
import { Select, Store } from '@ngxs/store';
import { ProductState } from '../../store/product/product.state';
import { Product } from '../../model/product.model';
import { Observable } from 'rxjs';
import * as ProductActions from '../../store/product/product.actions';
import { ImageSize } from 'libs/odoban-ui-library/src/lib/image/image.model';

interface PageEvent {
  first: number;
  rows: number;
  page: number;
  pageCount: number;
}

@Component({
  selector: 'odoban-web-experience-all-products-page',
  templateUrl: './all-products-page.component.html',
  styleUrl: './all-products-page.component.scss',
  encapsulation: ViewEncapsulation.None,
})
export class AllProductsPageComponent {
  // @ts-ignore
  @Select(ProductState.products) products$: Observable<Product[]>;
  sidebarVisible = false;
  products = [] as Product[];
  readonly ImageSize = ImageSize;

  constructor(private store: Store) {
    this.initData();
    this.setData();
  }

  initData() {
    this.store.dispatch(new ProductActions.FetchAll());
  }

  setData() {
    this.products$.subscribe((products: Product[]) => {
      this.products = products;
      this.productOptions = products.map((prod) => ({
        imageUrl: prod.productImage?.data?.attributes?.formats?.thumbnail?.url,
        title: prod.title,
        description: prod.productDetails,
        actionButtonLabel: 'Learn More',
        bgColor: 'green',
        url: '#',
      }));
    });
  }

  productOptions: ProductCardComponentModel[] = [];

  first = 0;

  rows = 10;

  onPageChange(event: PageEvent) {
    this.first = event.first;
    this.rows = event.rows;
  }
}
