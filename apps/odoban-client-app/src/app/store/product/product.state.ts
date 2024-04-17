import { Action, Selector, State, StateContext, StateToken } from '@ngxs/store';
import { Injectable } from '@angular/core';
import * as ProductActions from './product.actions';
import { Product } from '../../model/product.model';
import { ProductService } from '../../services/product.service';
import { tap } from 'rxjs';
import { SortState } from '../sort/sort.state';

interface ProductStateModel {
  products: Product[];
}

const PRODUCT_STATE_TOKEN = new StateToken<ProductStateModel>('product');

@State({
  name: PRODUCT_STATE_TOKEN,
  defaults: {
    products: [],
  },
})
@Injectable()
export class ProductState {
  constructor(private productService: ProductService) {}

  @Selector([ProductState])
  static products(
    state: ProductStateModel,
  ): Product[] {
    return state.products;
    /*
    return state.products.sort((a, b) => {
      const indexA = sortedProductIds.indexOf(a.productId);
      const indexB = sortedProductIds.indexOf(b.productId);

      if (indexA !== -1 && indexB !== -1) {
        return indexA - indexB;
      } else if (indexA !== -1) {
        return -1;
      } else if (indexB !== -1) {
        return 1;
      } else {
        return 0;
      }
    });
      */
  }

  @Action(ProductActions.FetchAll)
  fetchAll(ctx: StateContext<ProductStateModel>) {
    return this.productService.fetchProducts().pipe(
      tap((result) => {
        const state = ctx.getState();
        ctx.setState({
          ...state,
          products: result.data.map((productResponseModel) => ({
            ...productResponseModel.attributes,
            productId: productResponseModel.id,
          })),
        });
      })
    );
  }
}
