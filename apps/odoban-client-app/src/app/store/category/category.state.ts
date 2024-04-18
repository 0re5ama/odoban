import { Action, Selector, State, StateContext, StateToken } from '@ngxs/store';
import { Injectable } from '@angular/core';
import * as CategoryActions from './category.actions';
import { Category } from '../../model/category.model';
import { CategoryService } from '../../services/category.service';
import { tap } from 'rxjs';
import { ExclusionState } from '../exclusion/exclusion.state';
import { SortState } from '../sort/sort.state';

export interface CategoryStateModel {
  categories: Category[];
}

const CATEGORY_STATE_TOKEN = new StateToken<CategoryStateModel>('category');

@State<CategoryStateModel>({
  name: CATEGORY_STATE_TOKEN,
  defaults: {
    categories: [],
  },
})
@Injectable()
export class CategoryState {
  constructor(private categoryService: CategoryService) {}

  @Selector([ExclusionState.excludedCategoryIds, SortState.sortedCategoryIds])
  static categories(
    state: CategoryStateModel,
    excludedCategoryIds: number[],
    sortedCategoryIds: number[]
  ): Category[] {
    return state.categories.filter((category) => {
      return !excludedCategoryIds.includes(category.categoryId);
    }).sort((a, b) => {
      const indexA = sortedCategoryIds.indexOf(a.categoryId);
      const indexB = sortedCategoryIds.indexOf(b.categoryId);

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

  @Action(CategoryActions.FetchAll)
  fetchAll(ctx: StateContext<CategoryStateModel>) {
    return this.categoryService.fetchCategories().pipe(
      tap((result) => {
        const state = ctx.getState();
        ctx.setState({
          ...state,
          categories: result.data.map((categoryResponseModel) => ({
            ...categoryResponseModel.attributes,
            categoryId: categoryResponseModel.id,
          })),
        });
      })
    );
  }
}
