import { environment } from '../../environments/environment';

export class APIConstants {
  public static rootPath = environment.apiUrl;

  public static basePath = APIConstants.rootPath + '/catsy';

  public static fetchFragrancesUrl = APIConstants.basePath + '/fragrances';

  public static fetchSocialLinksUrl = APIConstants.rootPath + '/social-links';

  public static fetchContactUrl = APIConstants.rootPath + '/contact-page';

  public static fetchFanPageUrl = APIConstants.rootPath + '/fan-page';

  public static fetchCommunityPageUrl = APIConstants.rootPath + '/community-page';

  public static fetchWhereSoldPageUrl = APIConstants.rootPath + '/where-sold-page';

  public static fetchMediaPageUrl = APIConstants.rootPath + '/media-page';

  public static fetchScentLandingPageUrl = APIConstants.rootPath + '/scent-landing-page';

  public static fetchApplicationLandingPageUrl = APIConstants.rootPath + '/application-landing-page';

  public static fetchAboutPageUrl = APIConstants.rootPath + '/about-page';

  public static fetchProductsLandingPageUrl = APIConstants.rootPath + '/products-landing-page';

  public static fetchFAQPageUrl = APIConstants.rootPath + '/faq-page';

  public static fetchScentPageUrl = APIConstants.rootPath + '/scent-page';

  public static fetchPostsUrl = APIConstants.rootPath + '/posts';
}
