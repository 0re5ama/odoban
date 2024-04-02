import { Component, OnInit } from '@angular/core';
import * as ExclusionActions from './store/exclusion/exclusion.actions';
import { Store } from '@ngxs/store';

@Component({
  standalone: false,
  selector: 'odoban-web-experience-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss'],
})
export class AppComponent implements OnInit {
  constructor(private store: Store) {}

  ngOnInit(): void {
    this.store.dispatch(new ExclusionActions.FetchAll());
  }
}
