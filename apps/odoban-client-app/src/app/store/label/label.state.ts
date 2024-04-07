import { Action, Selector, State, StateContext, StateToken } from '@ngxs/store';
import { Injectable } from '@angular/core';
import * as LabelActions from './label.actions';
import { Label } from '../../model/label.model';
import { LabelService } from '../../services/label.service';
import { tap } from 'rxjs';
import { ExclusionState } from '../exclusion/exclusion.state';
import { SortState } from '../sort/sort.state';

interface LabelStateModel {
  labels: Label[];
}

const LABEL_STATE_TOKEN = new StateToken<LabelStateModel>(
  'label'
);

@State({
  name: LABEL_STATE_TOKEN,
  defaults: {
    labels: [],
  },
})
@Injectable()
export class LabelState {
  constructor(private labelService: LabelService) {}

  @Selector([ExclusionState.excludedLabelIds, SortState.sortedLabelIds])
  static labels(
    state: LabelStateModel,
    excludedLabelIds: number[],
    sortedLabelIds: number[]
  ): Label[] {
    return state.labels.filter((label) => {
      return !excludedLabelIds.includes(label.labelId);
    }).sort((a, b) => {
      const indexA = sortedLabelIds.indexOf(a.labelId);
      const indexB = sortedLabelIds.indexOf(b.labelId);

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

  @Action(LabelActions.FetchAll)
  fetchAll(ctx: StateContext<LabelStateModel>) {
    return this.labelService.fetchLabels().pipe(
      tap((result) => {
        const state = ctx.getState();
        ctx.setState({
          ...state,
          labels: result.data.map((labelResponseModel) => ({
            ...labelResponseModel.attributes,
            labelId: labelResponseModel.id,
          })),
        });
      })
    );
  }
}
