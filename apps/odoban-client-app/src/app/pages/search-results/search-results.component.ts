import { Component, OnInit, ViewEncapsulation } from '@angular/core';
import { CommonModule } from '@angular/common';
import * as FuzzySearchPageActions from '../../store/fuzzy-search/fuzzy-search.actions';

import { Select, Store } from '@ngxs/store';
import { FuzzySearchService } from '../../services/fuzzy-search.service';
import { ActivatedRoute, Router } from '@angular/router';
import { Observable, combineLatest } from 'rxjs';
import { FuzzySearchState } from '../../store/fuzzy-search/fuzzy-search.state';
import { FuzzySearchResponseModel } from '../../model/fuzzy-search.model';

@Component({
  selector: 'odoban-web-experience-search-results',
  templateUrl: './search-results.component.html',
  styleUrl: './search-results.component.scss',
  encapsulation: ViewEncapsulation.None,

})
export class SearchResultsComponent {
  // @ts-ignore
  @Select(FuzzySearchState.fuzzySearch) fuzzySearch$: Observable<FuzzySearchResponseModel>

  fuzzySearhResults = {} as FuzzySearchResponseModel;

  constructor(private store: Store,private route: ActivatedRoute,
    private router: Router, private fuzzySearchService: FuzzySearchService
    ) {
      this.initData();
      this.setData();
  }
  setData() {
    this.fuzzySearch$.subscribe((fuzSearch: FuzzySearchResponseModel) => {
        this.fuzzySearhResults = fuzSearch;
    });
  }
  

  searchText:any = ' ';

  initData() {
    this.store.dispatch(new FuzzySearchPageActions.FetchAll());
  }

  onSearchTextEntered(searchValue: any) {
    this.searchText - searchValue;
    console.log("hello" + this.searchText)
  }
}
