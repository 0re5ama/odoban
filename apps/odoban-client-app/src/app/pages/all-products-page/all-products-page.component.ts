import { Component, ViewEncapsulation } from '@angular/core';
import { ProductCardComponentModel } from '@odoban-web-experience/odoban-ui-library';
import { Select, Store } from '@ngxs/store';
import { ProductState } from '../../store/product/product.state';
import { MapProductToCard, Product } from '../../model/product.model';
import { Observable, combineLatest } from 'rxjs';
import * as ProductActions from '../../store/product/product.actions';
import * as AllProductPageActions from '../../store/all-product-page/all-product-page.actions';
import { ImageSize } from 'libs/odoban-ui-library/src/lib/image/image.model';
import { ProductService } from '../../services/product.service';
import {
  FilterGroupModel,
  SelectedFilters,
} from 'libs/odoban-ui-library/src/lib/filter-sidebar/filter-sidebar.component.model';
import { AllProductPageState } from '../../store/all-product-page/all-product-page.state';
import { PaginatorState } from 'primeng/paginator';

@Component({
  selector: 'odoban-web-experience-all-products-page',
  templateUrl: './all-products-page.component.html',
  styleUrl: './all-products-page.component.scss',
  encapsulation: ViewEncapsulation.None,
})
export class AllProductsPageComponent {
  // @ts-ignore
  @Select(ProductState.products) products$: Observable<Product[]>;
  @Select(AllProductPageState.selectedFilters)
  // @ts-ignore
  selectedFilters$: Observable<SelectedFilters>;

  sidebarVisible = false;
  products = [] as Product[];
  filters = [] as FilterGroupModel[];

  readonly ImageSize = ImageSize;

  constructor(private store: Store, private productService: ProductService) {
    this.initData();
    this.setData();
  }

  initData() {
    this.store.dispatch(new ProductActions.FetchAll());
    this.productService.getFilters().subscribe((filters) => {
      this.filters = filters;
    });
  }

  ngOnInit() {
    combineLatest([this.selectedFilters$, this.products$]).subscribe(
      ([selectedFilters, products]) => {
        this.productOptions = products
          .filter((prod) => {
            return (
              ((((selectedFilters.labels.length == 0 ||
                prod.labels.data.some((l) =>
                  selectedFilters.labels.includes(l.id)
                )) &&
                (selectedFilters.cats.length == 0 ||
                  prod.mainCategories.data.some((l) =>
                    selectedFilters.cats.includes(l.id)
                  )) &&
                (selectedFilters.scents.length == 0 ||
                  selectedFilters.scents.includes(prod.fragrance.data.id)) &&
                (selectedFilters.applications.length == 0 ||
                  prod.applications.data.some((l) =>
                    selectedFilters.applications.includes(l.id)
                  )) &&
                selectedFilters.types.length == 0) ||
                prod.types.data.some((l) =>
                  selectedFilters.types.includes(l.id)
                )) &&
                selectedFilters.benefits.length == 0) ||
              prod.productBenefits.data.some((l) =>
                selectedFilters.benefits.includes(l.id)
              )
            );
          })
          .map(MapProductToCard);
        this.pagination.totalRows = this.productOptions.length;
        this.pagination.first = 0;
        this.paginatedProductOptions = this.productOptions.slice(
          this.pagination.first,
          this.pagination.first + this.pagination.rows
        );
      }
    );
  }

  setData() {
    this.products$.subscribe((products: Product[]) => {
      this.products = products;
      this.productOptions = products.map(MapProductToCard);
      this.pagination.totalRows = this.productOptions.length;
      this.pagination.first = 0;
      this.paginatedProductOptions = this.productOptions.slice(
        this.pagination.first,
        this.pagination.first + this.pagination.rows
      );
    });
  }

  changeFilter = () => {
    const selectedFilters: SelectedFilters = {
      labels:
        this.filters
          ?.find((x) => x.id == 'label')
          ?.filters.filter((x) => x.selected)
          .map((x) => x.id) || [],
      cats:
        this.filters
          ?.find((x) => x.id == 'cat')
          ?.filters.filter((x) => x.selected)
          .map((x) => x.id) || [],
      scents:
        this.filters
          ?.find((x) => x.id == 'scent')
          ?.filters.filter((x) => x.selected)
          .map((x) => x.id) || [],
      applications:
        this.filters
          ?.find((x) => x.id == 'application')
          ?.filters.filter((x) => x.selected)
          .map((x) => x.id) || [],
      types:
        this.filters
          ?.find((x) => x.id == 'type')
          ?.filters.filter((x) => x.selected)
          .map((x) => x.id) || [],
      benefits:
        this.filters
          ?.find((x) => x.id == 'benefit')
          ?.filters.filter((x) => x.selected)
          .map((x) => x.id) || [],
    };

    this.store.dispatch(new AllProductPageActions.SetFilter(selectedFilters));
  };

  productOptions: ProductCardComponentModel[] = [];
  paginatedProductOptions: ProductCardComponentModel[] = [];

  pagination = {
    first: 0,
    rows: 8,
    totalRows: 0,
  };

  onPageChange(event: PaginatorState) {
    if (event) this.pagination = { ...this.pagination, ...event };
    this.paginatedProductOptions = this.productOptions.slice(
      this.pagination.first,
      this.pagination.first + this.pagination.rows
    );
  }
}
