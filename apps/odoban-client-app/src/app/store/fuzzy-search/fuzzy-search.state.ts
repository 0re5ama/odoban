import { Action, Selector, State, StateContext, StateToken } from "@ngxs/store";
import { FetchFuzzySearchResponseModel, FuzzySearchResponseModel } from "../../model/fuzzy-search.model";
import * as FuzzySearchAction from './fuzzy-search.actions';
import { FuzzySearchService } from "../../services/fuzzy-search.service";
import { Injectable } from "@angular/core";
import { tap } from "rxjs";

interface FuzzySearchStateModel {
    fuzzySearch: FuzzySearchResponseModel[];
}

const SEARCH_TOKEN = new StateToken<FuzzySearchStateModel>('search');
@State({
    name: SEARCH_TOKEN,
    defaults: {
        fuzzySearch: [],
    },
  })
@Injectable()
export class FuzzySearchState {
    constructor(private fuzzzySearchService: FuzzySearchService) {}

    @Selector([FuzzySearchState])
    static fuzzySearch(state: FuzzySearchStateModel): FuzzySearchResponseModel[] {
        return state.fuzzySearch;
    }

    @Action(FuzzySearchAction.FetchAll)
    fetchAll(ctx: StateContext<FuzzySearchStateModel>) {
        return this.fuzzzySearchService.fetchFuzzySearch().pipe(
            tap((result) => {
                const state = ctx.getState();
                ctx.setState({
                    ...state,
                    fuzzySearch: result.products.map((fuzzySearchResponseModel) => ({
                        id: fuzzySearchResponseModel.id,
                        title: fuzzySearchResponseModel.title,
                        directions: fuzzySearchResponseModel.directions,
                        faqs: fuzzySearchResponseModel.faqs,
                        productDetails: fuzzySearchResponseModel.productDetails,
                        webBullets: fuzzySearchResponseModel.webBullets,
                        familyCode: fuzzySearchResponseModel.familyCode,
                        webCopy: fuzzySearchResponseModel.webCopy
                    }))
                    });
                })
        );
    }
}
