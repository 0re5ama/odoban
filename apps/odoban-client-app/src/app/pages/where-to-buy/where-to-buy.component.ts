import { Component, OnInit } from '@angular/core';
import { WhereToBuyState } from '../../store/where-to-buy/where-to-buy.state';
import { WhereToBuy } from '../../model/where-to-buy.model';
import { Select, Store } from '@ngxs/store';
import * as WhereToBuyActions from '../../store/where-to-buy/where-to-buy.actions';

@Component({
  selector: 'odoban-web-experience-where-to-buy',
  templateUrl: './where-to-buy.component.html',
  styleUrls: ['./where-to-buy.component.scss'],
})
export class WhereToBuyComponent implements OnInit {
  // @ts-ignore
  @Select(WhereToBuyState.whereToBuy) whereToBuy$: Observable<WhereToBuy>;
  whereToBuy = {} as WhereToBuy;
  constructor(private store: Store) {
    this.initData();
    this.setData();
  }
  initData() {
    this.store.dispatch(new WhereToBuyActions.FetchAll());
  }

  setData() {
    this.whereToBuy$.subscribe((whereToBuy: WhereToBuy) => {
      this.whereToBuy = whereToBuy;
    });
  }

  imageUrls: string[] = [
    'assets/homeDepot.png',
    'assets/samsClub.png',
    'assets/walmart.png',
    'assets/valley-fresh.png',
    'assets/job-lot.png',
    'assets/bomgaas.png',
    'assets/chewy.png',
    'assets/ta.png',
    'assets/homeDepot.png',
    'assets/samsClub.png',
    'assets/walmart.png',
    'assets/valley-fresh.png',
    'assets/job-lot.png',
    'assets/bomgaas.png',
    'assets/chewy.png',
    'assets/ta.png',
    // Add as many image URLs as you want dynamically
  ];

  ngOnInit() {
    // You can perform additional initialization here if needed
  }
}
