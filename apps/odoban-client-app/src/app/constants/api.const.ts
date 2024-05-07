import { environment } from '../../environments/environment';

export class APIConstants {
  public static rootPath = environment.apiUrl;

  public static basePath = APIConstants.rootPath + '/catsy';

  public static fetchProductsUrl = APIConstants.basePath + '/products';

  public static fetchFragrancesUrl = APIConstants.basePath + '/fragrances';

  public static fetchApplicationsUrl = APIConstants.basePath + '/applications';

  public static fetchWhereSoldsUrl = APIConstants.basePath + '/where-solds';

  public static fetchMainCategoriesUrl = APIConstants.basePath + '/main-categories';

  public static fetchTypesUrl = APIConstants.basePath + '/types';

  public static fetchLabelsUrl = APIConstants.basePath + '/labels';

  public static fetchProductBenefitsUrl = APIConstants.basePath + '/product-benefits';

  public static fetchSocialLinksUrl = APIConstants.rootPath + '/social-links';

  public static fetchPostsUrl = APIConstants.rootPath + '/posts';

  public static fetchPostCategoriesUrl = APIConstants.rootPath + '/post-categories';

  public static fetchFaqsUrl = APIConstants.rootPath + '/faqs';

  public static fetchExclusionUrl = APIConstants.rootPath + '/exclusion';

  public static fetchSortUrl = APIConstants.rootPath + '/sort';

  public static fetchHeaderUrl = APIConstants.rootPath + '/header';

  public static fetchFooterUrl = APIConstants.rootPath + '/footer';

  public static fetchReviewsUrl = APIConstants.rootPath + '/reviews';

  public static fetchPersonalizationUrl = APIConstants.rootPath + '/personalization';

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

  public static fetchHomePageUrl = APIConstants.rootPath + '/home-page';

  public static fetchApplicationsPageUrl = APIConstants.rootPath + '/applications-page';

  public static fetchMainCategoriesPageUrl = APIConstants.rootPath + '/main-categories-page';

  public static fetchBlogPageUrl = APIConstants.rootPath + '/blog-page';

  public static fetchProductPageUrl = APIConstants.rootPath + '/product-page';

  public static fetchFuzzySearchPageUrl = APIConstants.rootPath + '/fuzzy-search';
}
