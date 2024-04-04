import { Component, ViewEncapsulation } from '@angular/core';
import { Community } from '../../model/community.model';
import { Select, Store } from '@ngxs/store';
import * as CommunityActions from '../../store/community/community.actions';
import { CommunityState } from '../../store/community/community.state';
import { Observable } from 'rxjs';
import { ImageSize } from 'libs/odoban-ui-library/src/lib/image/image.model';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'odoban-web-experience-community-page',
  templateUrl: './community-page.component.html',
  styleUrls: ['./community-page.component.scss'],
  encapsulation: ViewEncapsulation.None,
})
export class CommunityPageComponent {
  // @ts-ignore
  @Select(CommunityState.community) community$: Observable<Community>;
  community = {} as Community;
  readonly ImageSize = ImageSize;
  constructor(
    private store: Store,
    private route: ActivatedRoute,
    private router: Router
  ) {
    this.initData();
    this.setData();
  }
  initData() {
    this.store.dispatch(new CommunityActions.FetchAll());
  }

  setData() {
    this.community$.subscribe((community: Community) => {
      this.community = community;
    });
  }

  onOdoBanditsClick() {
    this.router.navigate(['odobandits']);
  }

  onOdoShowClick() {
    this.router.navigate(['odoshow']);
  }
}
