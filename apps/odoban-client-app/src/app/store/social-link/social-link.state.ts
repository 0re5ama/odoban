import { Action, Selector, State, StateContext, StateToken } from '@ngxs/store';
import { Injectable } from '@angular/core';
import * as SocialLinkActions from './social-link.actions';
import { SocialLink } from '../../model/social-link.model';
import { SocialLinkService } from '../../services/social-link.service';
import { tap } from 'rxjs';

interface SocialLinkStateModel {
  socialLinks: SocialLink[];
}

const SOCIAL_LINK_STATE_TOKEN = new StateToken<SocialLinkStateModel>(
  'socialLink'
);

@State<SocialLinkStateModel>({
  name: SOCIAL_LINK_STATE_TOKEN,
  defaults: {
    socialLinks: [],
  },
})
@Injectable()
export class SocialLinkState {
  constructor(private socialLinkService: SocialLinkService) {}

  @Selector([SocialLinkState])
  static socialLinks(state: SocialLinkStateModel): SocialLink[] {
    return state.socialLinks;
  }

  @Action(SocialLinkActions.FetchAll)
  fetchAll(ctx: StateContext<SocialLinkStateModel>) {
    return this.socialLinkService.fetchSocialLinks().pipe(
      tap((result) => {
        console.log('linklinklink', result);
        const state = ctx.getState();
        ctx.setState({
          ...state,
          socialLinks: result.data.map((socialLinkResponseModel) => ({
            ...socialLinkResponseModel.attributes,
            socialLinkId: socialLinkResponseModel.id,
          })),
        });
      })
    );
  }
}
