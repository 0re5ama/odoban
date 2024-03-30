import { Action, Selector, State, StateContext, StateToken } from '@ngxs/store';
import { Injectable } from '@angular/core';
import * as FragranceActions from './community.actions';
import { tap } from 'rxjs';
import { Community } from '../../model/community.model';
import { CommunityService } from '../../services/community.service';

interface CommunityStateModel {
  community: Community;
}

const COMMUNITY_STATE_TOKEN = new StateToken<CommunityStateModel>('community');

@State({
  name: COMMUNITY_STATE_TOKEN,
  defaults: {
    community: {} as Community,
  },
})
@Injectable()
export class CommunityState {
  constructor(private communityService: CommunityService) {}

  @Selector([CommunityState])
  static community(state: CommunityStateModel): Community {
    return state.community;
  }

  @Action(FragranceActions.FetchAll)
  fetchAll(ctx: StateContext<CommunityStateModel>) {
    return this.communityService.fetchCommunity().pipe(
      tap((result) => {
        const state = ctx.getState();
        ctx.setState({
          ...state,
          community: result.data.attributes,
        });
      })
    );
  }
}
