import { Action, Selector, State, StateContext, StateToken } from '@ngxs/store';
import { Injectable } from '@angular/core';
import * as CategoryActions from './category.actions';
import { Category } from '../../model/category.model';
import { CategoryService } from '../../services/category.service';
import { tap } from 'rxjs';
import { ExclusionState } from '../exclusion/exclusion.state';

interface CategoryStateModel {
  categories: Category[];
}

const category_STATE_TOKEN = new StateToken<CategoryStateModel>('category');

@State<CategoryStateModel>({
  name: category_STATE_TOKEN,
  defaults: {
    categories: [],
  },
})
@Injectable()
export class CategoryState {
  constructor(private categoryService: CategoryService) {}

  @Selector([ExclusionState.excludedCategoryIds])
  static categories(
    state: CategoryStateModel,
    excludedCategoryIds: number[]
  ): Category[] {
    return state.categories.filter((category) => {
      return !excludedCategoryIds.includes(category.categoryId);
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
