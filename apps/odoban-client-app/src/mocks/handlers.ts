import { http, HttpResponse } from 'msw';

import * as fetchFragrances from './data/fetch-fragrances.json';
import * as fetchContactPage from './data/fetch-contact-page.json';
import * as fetchFanPage from './data/fetch-fan-page.json';
import * as fetchSocialLinks from './data/fetch-social-links.json';
import * as fetchCommunityPage from './data/fetch-community-page.json';

export const handlers = [
  http.get('*/api/catsy/fragrances', () => {
    return HttpResponse.json(fetchFragrances);
  }),
  http.get('*/api/social-links', () => {
    return HttpResponse.json(fetchSocialLinks);
  }),
  http.get('*/api/contact-page', () => {
    return HttpResponse.json(fetchContactPage);
  }),
  http.get('*/api/fan-page', () => {
    return HttpResponse.json(fetchFanPage);
  }),
  http.get('*/api/community-page', () => {
    return HttpResponse.json(fetchCommunityPage);
  }),
];
