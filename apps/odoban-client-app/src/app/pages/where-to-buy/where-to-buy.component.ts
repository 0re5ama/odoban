import { Component, OnInit, ViewEncapsulation } from '@angular/core';
import { WhereToBuyState } from '../../store/where-to-buy/where-to-buy.state';
import { WhereToBuy } from '../../model/where-to-buy.model';
import { Select, Store } from '@ngxs/store';
import * as WhereToBuyActions from '../../store/where-to-buy/where-to-buy.actions';
import * as WhereSoldActions from '../../store/where-sold/where-sold.actions';
import { WhereSoldState } from '../../store/where-sold/where-sold.state';
import { WhereSold } from '../../model/where-sold.model';
import { ImageSize } from 'libs/odoban-ui-library/src/lib/image/image.model';

@Component({
  selector: 'odoban-web-experience-where-to-buy',
  templateUrl: './where-to-buy.component.html',
  styleUrls: ['./where-to-buy.component.scss'],
  encapsulation: ViewEncapsulation.None,
})
export class WhereToBuyComponent implements OnInit {
  // @ts-ignore
  @Select(WhereToBuyState.whereToBuy) whereToBuy$: Observable<WhereToBuy>;
  // @ts-ignore
  @Select(WhereSoldState.whereSolds) whereSolds$: Observable<WhereSold[]>;
  whereToBuy = {} as WhereToBuy;
  whereSolds = [] as WhereSold[];
  readonly ImageSize = ImageSize;
  constructor(private store: Store) {
    this.initData();
    this.setData();
  }
  initData() {
    this.store.dispatch(new WhereToBuyActions.FetchAll());
    this.store.dispatch(new WhereSoldActions.FetchAll());
  }

  setData() {
    this.whereToBuy$.subscribe((whereToBuy: WhereToBuy) => {
      this.whereToBuy = whereToBuy;
    });
    this.whereSolds$.subscribe((whereSolds: WhereSold[]) => {
      console.log('something', whereSolds);
      this.whereSolds = whereSolds.filter((x) => x.logo.data);
    });
  }

  ngOnInit() {
    // You can perform additional initialization here if needed
  }
}
