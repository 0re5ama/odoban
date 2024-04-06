import { Component, ViewEncapsulation } from '@angular/core';
import * as AboutActions from '../../store/about/about.actions';
import { AboutState } from '../../store/about/about.state';
import { Select, Store } from '@ngxs/store';
import { About } from '../../model/about.model';
import { ImageSize } from 'libs/odoban-ui-library/src/lib/image/image.model';

@Component({
  selector: 'odoban-web-experience-our-story',
  templateUrl: './our-story.component.html',
  styleUrls: ['./our-story.component.scss'],
  encapsulation: ViewEncapsulation.None,
})
export class OurStoryComponent {
  // @ts-ignore
  @Select(AboutState.about) about$: Observable<About>;
  about = {} as About;
  readonly ImageSize = ImageSize;
  constructor(private store: Store) {
    this.initData();
    this.setData();
  }
  initData() {
    this.store.dispatch(new AboutActions.FetchAll());
  }

  setData() {
    this.about$.subscribe((about: About) => {
      this.about = about;
    });
  }
}
