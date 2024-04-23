import { Action, Selector, State, StateContext, StateToken } from '@ngxs/store';
import { Injectable } from '@angular/core';
import * as ProductPageActions from './product-page.actions';
import { tap } from 'rxjs';
import { ProductPage } from '../../model/product-page.model';
import { ProductPageService } from '../../services/product-page.service';

interface ProductPageStateModel {
  productPage: ProductPage;
}

const PRODUCT_PAGE_STATE_TOKEN = new StateToken<ProductPageStateModel>(
  'productPage'
);

@State({
  name: PRODUCT_PAGE_STATE_TOKEN,
  defaults: {
    productPage: {} as ProductPage,
  },
})
@Injectable()
export class ProductPageState {
  constructor(private productPageService: ProductPageService) {}

  @Selector([ProductPageState])
  static productPage(state: ProductPageStateModel): ProductPage {
    return state.productPage;
  }

  @Action(ProductPageActions.FetchAll)
  fetchAll(ctx: StateContext<ProductPageStateModel>) {
    return this.productPageService.fetchProductPage().pipe(
      tap((result) => {
        console.log('pageres', result);
        const state = ctx.getState();
        ctx.setState({
          ...state,
          productPage: result.data.attributes,
        });
      })
    );
  }
}
