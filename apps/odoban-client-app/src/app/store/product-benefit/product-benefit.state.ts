import { Action, Selector, State, StateContext, StateToken } from '@ngxs/store';
import { Injectable } from '@angular/core';
import * as ProductBenefitActions from './product-benefit.actions';
import { ProductBenefit } from '../../model/product-benefit.model';
import { ProductBenefitService } from '../../services/product-benefit.service';
import { tap } from 'rxjs';
import { ExclusionState } from '../exclusion/exclusion.state';
import { SortState } from '../sort/sort.state';

interface ProductBenefitStateModel {
  productBenefits: ProductBenefit[];
}

const PRODUCTBENEFIT_STATE_TOKEN = new StateToken<ProductBenefitStateModel>(
  'productBenefit'
);

@State({
  name: PRODUCTBENEFIT_STATE_TOKEN,
  defaults: {
    productBenefits: [],
  },
})
@Injectable()
export class ProductBenefitState {
  constructor(private productBenefitService: ProductBenefitService) {}

  @Selector([ExclusionState.excludedProductBenefitIds, SortState.sortedProductBenefitIds])
  static productBenefits(
    state: ProductBenefitStateModel,
    excludedProductBenefitIds: number[],
    sortedProductBenefitIds: number[]
  ): ProductBenefit[] {
    return state.productBenefits.filter((productBenefit) => {
      return !excludedProductBenefitIds.includes(productBenefit.productBenefitId);
    }).sort((a, b) => {
      const indexA = sortedProductBenefitIds.indexOf(a.productBenefitId);
      const indexB = sortedProductBenefitIds.indexOf(b.productBenefitId);

      if (indexA !== -1 && indexB !== -1) {
        return indexA - indexB;
      }
      else if (indexA !== -1) {
        return -1;
      } else if (indexB !== -1) {
        return 1;
      } else {
        return 0;
      }
    });
  }

  @Action(ProductBenefitActions.FetchAll)
  fetchAll(ctx: StateContext<ProductBenefitStateModel>) {
    return this.productBenefitService.fetchProductBenefits().pipe(
      tap((result) => {
        const state = ctx.getState();
        ctx.setState({
          ...state,
          productBenefits: result.data.map((productBenefitResponseModel) => ({
            ...productBenefitResponseModel.attributes,
            productBenefitId: productBenefitResponseModel.id,
          })),
        });
      })
    );
  }
}
