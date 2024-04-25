import { Action, Selector, State, StateContext, StateToken } from '@ngxs/store';
import { Injectable } from '@angular/core';
import * as ProductActions from './product.actions';
import { Product } from '../../model/product.model';
import { ProductService } from '../../services/product.service';
import { tap } from 'rxjs';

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
  static products(state: ProductStateModel): Product[] {
    return state.products;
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
