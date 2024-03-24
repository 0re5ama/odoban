import { environment } from '../../environments/environment';

export class APIConstants {
  public static rootPath = environment.apiUrl;

  public static basePath = APIConstants.rootPath + '/catsy';

  public static fetchFragrancesUrl = APIConstants.basePath + '/fragrances';

  public static fetchSocialLinksUrl = APIConstants.rootPath + '/social-links';

  public static fetchContactUrl = APIConstants.rootPath + '/contact-page';

  public static fetchFanPageUrl = APIConstants.rootPath + '/fan-page';

  public static fetchCommunityPageUrl = APIConstants.rootPath + '/community-page';
}
