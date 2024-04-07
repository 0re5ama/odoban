import { Action, Selector, State, StateContext, StateToken } from '@ngxs/store';
import { Injectable } from '@angular/core';
import * as TypeActions from './type.actions';
import { Type } from '../../model/type.model';
import { TypeService } from '../../services/type.service';
import { tap } from 'rxjs';
import { ExclusionState } from '../exclusion/exclusion.state';
import { SortState } from '../sort/sort.state';

interface TypeStateModel {
  types: Type[];
}

const TYPE_STATE_TOKEN = new StateToken<TypeStateModel>(
  'type'
);

@State({
  name: TYPE_STATE_TOKEN,
  defaults: {
    types: [],
  },
})
@Injectable()
export class TypeState {
  constructor(private typeService: TypeService) {}

  @Selector([ExclusionState.excludedTypeIds, SortState.sortedTypeIds])
  static types(
    state: TypeStateModel,
    excludedTypeIds: number[],
    sortedTypeIds: number[]
  ): Type[] {
    return state.types.filter((type) => {
      return !excludedTypeIds.includes(type.typeId);
    }).sort((a, b) => {
      const indexA = sortedTypeIds.indexOf(a.typeId);
      const indexB = sortedTypeIds.indexOf(b.typeId);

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

  @Action(TypeActions.FetchAll)
  fetchAll(ctx: StateContext<TypeStateModel>) {
    return this.typeService.fetchTypes().pipe(
      tap((result) => {
        const state = ctx.getState();
        ctx.setState({
          ...state,
          types: result.data.map((typeResponseModel) => ({
            ...typeResponseModel.attributes,
            typeId: typeResponseModel.id,
          })),
        });
      })
    );
  }
}
