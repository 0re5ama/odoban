import { environment } from '../../environments/environment';

export class APIConstants {
  private static basePath = environment.apiUrl + '/catsy';

  public static fetchFragrancesUrl = APIConstants.basePath + '/fragrances';
}
