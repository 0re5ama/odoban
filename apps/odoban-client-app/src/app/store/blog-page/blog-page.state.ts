import { Action, Selector, State, StateContext, StateToken } from '@ngxs/store';
import { Injectable } from '@angular/core';
import * as BlogPageActions from './blog-page.actions';
import { tap } from 'rxjs';
import { BlogPage } from '../../model/blog-page.model';
import { BlogPageService } from '../../services/blog-page.service';

interface BlogPageStateModel {
  blogPage: BlogPage;
}

const BLOG_PAGE_STATE_TOKEN = new StateToken<BlogPageStateModel>('blogPage');

@State({
  name: BLOG_PAGE_STATE_TOKEN,
  defaults: {
    blogPage: {} as BlogPage,
  },
})
@Injectable()
export class BlogPageState {
  constructor(private scentService: BlogPageService) {}

  @Selector([BlogPageState])
  static blogPage(state: BlogPageStateModel): BlogPage {
    return state.blogPage;
  }

  @Action(BlogPageActions.FetchAll)
  fetchAll(ctx: StateContext<BlogPageStateModel>) {
    return this.scentService.fetchBlogPage().pipe(
      tap((result) => {
        const state = ctx.getState();
        ctx.setState({
          ...state,
          blogPage: result.data.attributes,
        });
      })
    );
  }
}
