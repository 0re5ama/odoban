import { Action, Selector, State, StateContext, StateToken } from '@ngxs/store';
import { Injectable } from '@angular/core';
import * as ExclusionActions from './exclusion.actions';
import { ExclusionService } from '../../services/exclusion.service';
import { tap } from 'rxjs';

export interface ExclusionStateModel {
  fragranceIds: number[];
  applicationIds: number[];
  labelIds: number[];
  typeIds: number[];
  productBenefitIds: number[];
  whereSoldIds: number[];
  categoryIds: number[];
}

const EXCLUSION_STATE_TOKEN = new StateToken<ExclusionStateModel>('exclusion');

@State<ExclusionStateModel>({
  name: EXCLUSION_STATE_TOKEN,
  defaults: {
    fragranceIds: [],
    applicationIds: [],
    labelIds: [],
    typeIds: [],
    productBenefitIds: [],
    whereSoldIds: [],
    categoryIds: [],
  },
})
@Injectable()
export class ExclusionState {
  constructor(private exclusionService: ExclusionService) {}

  @Selector([ExclusionState])
  static excludedFragranceIds(state: ExclusionStateModel): number[] {
    return state.fragranceIds;
  }

  @Selector([ExclusionState])
  static excludedApplicationIds(state: ExclusionStateModel): number[] {
    return state.applicationIds;
  }

  @Selector([ExclusionState])
  static excludedLabelIds(state: ExclusionStateModel): number[] {
    return state.labelIds;
  }

  @Selector([ExclusionState])
  static excludedTypeIds(state: ExclusionStateModel): number[] {
    return state.typeIds;
  }
  @Selector([ExclusionState])
  static excludedProductBenefitIds(state: ExclusionStateModel): number[] {
    return state.productBenefitIds;
  }

  @Selector([ExclusionState])
  static excludedWhereSoldIds(state: ExclusionStateModel): number[] {
    return state.whereSoldIds;
  }

  @Selector([ExclusionState])
  static excludedCategoryIds(state: ExclusionStateModel): number[] {
    return state.categoryIds;
  }

  @Selector([ExclusionState])
  static excludedApplicationIds(state: ExclusionStateModel): number[] {
    return state.applicationIds;
  }

  @Selector([ExclusionState])
  static excludedLabelIds(state: ExclusionStateModel): number[] {
    return state.labelIds;
  }

  @Selector([ExclusionState])
  static excludedTypeIds(state: ExclusionStateModel): number[] {
    return state.typeIds;
  }
  @Selector([ExclusionState])
  static excludedProductBenefitIds(state: ExclusionStateModel): number[] {
    return state.productBenefitIds;
  }

  @Selector([ExclusionState])
  static excludedWhereSoldIds(state: ExclusionStateModel): number[] {
    return state.whereSoldIds;
  }

  @Action(ExclusionActions.FetchAll)
  fetchAll(ctx: StateContext<ExclusionStateModel>) {
    return this.exclusionService.fetchExclusion().pipe(
      tap((result) => {
        ctx.patchState({
          fragranceIds: result.data.attributes.fragrances.data.map(
            (fragrance) => fragrance.id
          ),
          applicationIds: result.data.attributes.applications.data.map(
            (application) => application.id
          ),
          labelIds: result.data.attributes.applications.data.map(
            (label) => label.id
          ),
          typeIds: result.data.attributes.applications.data.map(
            (type) => type.id
          ),
          productBenefitIds: result.data.attributes.applications.data.map(
            (productBenefit) => productBenefit.id
          ),
          whereSoldIds: result.data.attributes.applications.data.map(
            (whereSold) => whereSold.id
          ),
          categoryIds: result.data.attributes.mainCategories.data.map(
            (cat) => cat.id
          ),
        });
      })
    );
  }
}
