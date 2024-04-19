import { Action, Selector, State, StateContext, StateToken } from '@ngxs/store';
import { Injectable } from '@angular/core';
import * as BlogActions from './blog.actions';
import { Post, PostCategory } from '../../model/blog.model';
import { BlogService } from '../../services/blog.service';
import { tap } from 'rxjs';

export interface BlogStateModel {
  postCategories: PostCategory[];
  posts: Post[];
}

const BLOG_STATE_TOKEN = new StateToken<BlogStateModel>('blog');

@State<BlogStateModel>({
  name: BLOG_STATE_TOKEN,
  defaults: {
    postCategories: [],
    posts: [],
  },
})
@Injectable()
export class BlogState {
  constructor(private blogService: BlogService) {}

  @Selector([BlogState])
  static posts(state: BlogStateModel): Post[] {
    return state.posts;
  }

  @Selector([BlogState])
  static postCategories(state: BlogStateModel): PostCategory[] {
    return state.postCategories;
  }

  @Action(BlogActions.FetchAllCategories)
  fetchAllCategories(ctx: StateContext<BlogStateModel>) {
    return this.blogService.fetchPostCategories().pipe(
      tap((result) => {
        const state = ctx.getState();
        ctx.setState({
          ...state,
          postCategories: result.data.map((cat) => ({
            ...cat.attributes,
            categoryId: cat.id,
          })),
        });
      })
    );
  }

  @Action(BlogActions.FetchAllPosts)
  fetchAllPosts(ctx: StateContext<BlogStateModel>) {
    return this.blogService.fetchPosts().pipe(
      tap((result) => {
        const state = ctx.getState();
        ctx.setState({
          ...state,
          posts: result.data.map((post) => ({
            ...post.attributes,
            postId: post.id,
          })),
        });
      })
    );
  }
}
