import { Component, ViewEncapsulation } from '@angular/core';
import { Observable, combineLatest } from 'rxjs';
import { Post } from '../../model/blog.model';
import { BlogState } from '../../store/blog/blog.state';
import { ActivatedRoute } from '@angular/router';
import * as BlogActions from '../../store/blog/blog.actions';
import { Select, Store } from '@ngxs/store';
import { ImageSize } from 'libs/odoban-ui-library/src/lib/image/image.model';

@Component({
  selector: 'odoban-web-experience-blog-detail',
  templateUrl: './blog-detail.component.html',
  styleUrl: './blog-detail.component.scss',
  encapsulation: ViewEncapsulation.None,
})
export class BlogDetailComponent {
  constructor(private route: ActivatedRoute, private store: Store) {
    this.initData();
    this.setData();
  }

  // @ts-ignore
  @Select(BlogState.posts) posts$: Observable<Post[]>;

  posts = [] as Post[];
  post = {} as Post;
  readonly ImageSize = ImageSize;

  initData() {
    this.store.dispatch(new BlogActions.FetchAllPosts());
  }
  setData() {
    this.posts$.subscribe((posts: Post[]) => {
      this.posts = posts;
    });
  }

  ngOnInit(): void {
    combineLatest([this.route.params, this.posts$]).subscribe(([params]) => {
      const slug: string = params['slug'];
      this.post = this.posts.find((post) => post.slug == slug) || ({} as Post);
    });
  }
}
