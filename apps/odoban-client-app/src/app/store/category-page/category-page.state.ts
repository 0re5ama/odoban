import { Action, Selector, State, StateContext, StateToken } from '@ngxs/store';
import { Injectable } from '@angular/core';
import * as CategoryPageActions from './category-page.actions';
import { tap } from 'rxjs';
import { CategoryPage } from '../../model/category-page.model';
import { CategoryPageService } from '../../services/category-page.service';

interface CategoryPageStateModel {
  categoryPage: CategoryPage;
}

const CATEGORY_PAGE_STATE_TOKEN = new StateToken<CategoryPageStateModel>(
  'categoryPage'
);

@State({
  name: CATEGORY_PAGE_STATE_TOKEN,
  defaults: {
    categoryPage: {} as CategoryPage,
  },
})
@Injectable()
export class CategoryPageState {
  constructor(private categoryPageService: CategoryPageService) {}

  @Selector([CategoryPageState])
  static categoryPage(state: CategoryPageStateModel): CategoryPage {
    return state.categoryPage;
  }

  @Action(CategoryPageActions.FetchAll)
  fetchAll(ctx: StateContext<CategoryPageStateModel>) {
    return this.categoryPageService.fetchCategoryPage().pipe(
      tap((result) => {
        const state = ctx.getState();
        ctx.setState({
          ...state,
          categoryPage: result.data.attributes,
        });
      })
    );
  }
}
