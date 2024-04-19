import { Component, ViewEncapsulation } from '@angular/core';
import { CommonModule } from '@angular/common';
import { BlogState } from '../../store/blog/blog.state';
import { Observable } from 'rxjs';
import { Post } from '../../model/blog.model';
import { Select, Store } from '@ngxs/store';
import * as BlogActions from '../../store/blog/blog.actions';
import * as BlogPageActions from '../../store/blog-page/blog-page.actions';
import { BlogPageState } from '../../store/blog-page/blog-page.state';
import { BlogPage } from '../../model/blog-page.model';

interface PageEvent {
  first: number;
  rows: number;
  page: number;
  pageCount: number;
}

@Component({
  selector: 'odoban-web-experience-blog-page',
  templateUrl: './blog-page.component.html',
  styleUrl: './blog-page.component.scss',
  encapsulation: ViewEncapsulation.None,
})
export class BlogPageComponent {
  // @ts-ignore
  @Select(BlogPageState.blogPage) blogPage$: Observable<BlogPage>;
  // @ts-ignore
  @Select(BlogState.posts) posts$: Observable<Post[]>;

  blogPage = {} as BlogPage;
  constructor(private store: Store) {
    this.initData();
    this.setData();
  }

  initData() {
    this.store.dispatch(new BlogPageActions.FetchAll());
    this.store.dispatch(new BlogActions.FetchAllPosts());
  }

  setData() {
    this.blogPage$.subscribe((blogPage) => {
      console.log('bbbbbbbbbbb', blogPage);
      this.blogPage = blogPage;
    });

    this.posts$.subscribe((posts: Post[]) => {
      this.posts = posts;
    });
  }

  posts = [] as Post[];

  first = 0;

  rows = 10;

  onPageChange(event: PageEvent) {
    this.first = event.first;
    this.rows = event.rows;
  }
}
