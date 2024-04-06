import { Component } from '@angular/core';
import { OdoShow } from '../../model/odoshow.model';
import { Select, Store } from '@ngxs/store';
import * as OdoShowActions from '../../store/odoshow/odoshow.actions';
import { OdoShowState } from '../../store/odoshow/odoshow.state';
import { Observable } from 'rxjs';
import { DomSanitizer } from '@angular/platform-browser';

@Component({
  selector: 'odoban-web-experience-odo-show-page',
  templateUrl: './odo-show-page.component.html',
  styleUrls: ['./odo-show-page.component.scss'],
})
export class OdoShowPageComponent {
  // @ts-ignore
  @Select(OdoShowState.odoShow) odoShow$: Observable<OdoShow>;
  odoShow = {} as OdoShow;
  sanitizer: DomSanitizer;
  constructor(private store: Store, sanitizer: DomSanitizer) {
    this.initData();
    this.setData();
    this.sanitizer = sanitizer;
  }

  initData() {
    this.store.dispatch(new OdoShowActions.FetchAll());
  }

  setData() {
    this.odoShow$.subscribe((odoShow: OdoShow) => {
      console.log('change', odoShow);
      this.odoShow = odoShow;
      this.videoIds = [
        odoShow.mediaLinks.media1Id,
        odoShow.mediaLinks.media2Id,
        odoShow.mediaLinks.media3Id,
        odoShow.mediaLinks.media4Id,
        odoShow.mediaLinks.media5Id,
        odoShow.mediaLinks.media6Id,
      ];
    });
  }

  videoIds: string[] = [];

  onWatchOdoShow() {
    //route somewhere
  }

  onListenOdoShow() {
    //route somewhere
  }
}
