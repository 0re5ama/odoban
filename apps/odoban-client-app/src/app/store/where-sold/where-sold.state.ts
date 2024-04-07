import { Action, Selector, State, StateContext, StateToken } from '@ngxs/store';
import { Injectable } from '@angular/core';
import * as FragranceActions from './where-sold.actions';
import { tap } from 'rxjs';
import { WhereSold } from '../../model/where-sold.model';
import { WhereSoldService } from '../../services/where-sold.service';
import { ExclusionState } from '../exclusion/exclusion.state';
import { SortState } from '../sort/sort.state';

interface WhereSoldStateModel {
  whereSolds: WhereSold[];
}

const WHERE_TO_BUY_STATE_TOKEN = new StateToken<WhereSoldStateModel>(
  'whereSolds'
);

@State({
  name: WHERE_TO_BUY_STATE_TOKEN,
  defaults: {
    whereSolds: [] as WhereSold[],
  },
})
@Injectable()
export class WhereSoldState {
  constructor(private whereSoldService: WhereSoldService) {}

  @Selector([ExclusionState.excludedWhereSoldIds, SortState.sortedWhereSoldIds])
  static whereSolds(state: WhereSoldStateModel,
                    excludedWhereSoldIds: number[],
                    sortedWhereSoldIds: number[]
  ): WhereSold[] {
    return state.whereSolds.filter((whereSold) => {
      return !excludedWhereSoldIds.includes(whereSold.whereSoldId);
    }).sort((a, b) => {
      const indexA = sortedWhereSoldIds.indexOf(a.whereSoldId);
      const indexB = sortedWhereSoldIds.indexOf(b.whereSoldId);

      if (indexA !== -1 && indexB !== -1) {
        return indexA - indexB;
      }
      else if (indexA !== -1) {
        return -1;
      } else if (indexB !== -1) {
        return 1;
      } else {
        return 0;
      }
    });
  }

  @Action(FragranceActions.FetchAll)
  fetchAll(ctx: StateContext<WhereSoldStateModel>) {
    return this.whereSoldService.fetchWhereSold().pipe(
      tap((result) => {
        const state = ctx.getState();
        ctx.setState({
          ...state,
          whereSolds: result.data.map((x) => ({
            ...x.attributes,
            whereSoldId: x.id,
          })),
        });
      })
    );
  }
}
