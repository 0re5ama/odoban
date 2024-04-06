import { Component, ViewEncapsulation } from '@angular/core';
import { Select, Store } from '@ngxs/store';
import * as OdoBanditActions from '../../store/odobandit/odobandit.actions';
import { OdoBanditState } from '../../store/odobandit/odobandit.state';
import { Observable } from 'rxjs';
import { OdoBandit } from '../../model/odobandit.model';

@Component({
  selector: 'odoban-web-experience-odo-bandits-page',
  templateUrl: './odo-bandits-page.component.html',
  styleUrls: ['./odo-bandits-page.component.scss'],
  encapsulation: ViewEncapsulation.None,
})
export class OdoBanditsPageComponent {
  // @ts-ignore
  @Select(OdoBanditState.odobandit) odobandit$: Observable<OdoBandit>;
  odobandit = {} as OdoBandit;
  constructor(private store: Store) {
    this.initData();
    this.setData();
  }

  visible = false;
  showDialog() {
    //Open a form modal
    this.visible = true;
  }

  initData() {
    this.store.dispatch(new OdoBanditActions.FetchAll());
  }

  setData() {
    this.odobandit$.subscribe((contact: OdoBandit) => {
      this.odobandit = contact;
    });
  }
}
