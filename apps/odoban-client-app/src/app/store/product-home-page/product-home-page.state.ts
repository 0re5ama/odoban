import { Action, Selector, State, StateContext, StateToken } from '@ngxs/store';
import { Injectable } from '@angular/core';
import * as ProductHomePageActions from './product-home-page.actions';
import { tap } from 'rxjs';
import { ProductHomePage } from '../../model/product-home-page.model';
import { ProductHomePageService } from '../../services/product-home-page.service';

interface ProductHomePageStateModel {
  productHomePage: ProductHomePage;
}

const PRODUCT_HOME_PAGE_STATE_TOKEN = new StateToken<ProductHomePageStateModel>(
  'productHomePage'
);

@State({
  name: PRODUCT_HOME_PAGE_STATE_TOKEN,
  defaults: {
    productHomePage: {} as ProductHomePage,
  },
})
@Injectable()
export class ProductHomePageState {
  constructor(private productHomePageService: ProductHomePageService) {}

  @Selector([ProductHomePageState])
  static productHomePage(state: ProductHomePageStateModel): ProductHomePage {
    return state.productHomePage;
  }

  @Action(ProductHomePageActions.FetchAll)
  fetchAll(ctx: StateContext<ProductHomePageStateModel>) {
    return this.productHomePageService.fetchProductHomePage().pipe(
      tap((result) => {
        const state = ctx.getState();
        ctx.setState({
          ...state,
          productHomePage: result.data.attributes,
        });
      })
    );
  }
}
