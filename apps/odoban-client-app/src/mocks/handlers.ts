import { http, HttpResponse } from 'msw';

import * as fetchFragrances from './data/fetch-fragrances.json';
import * as fetchContactPage from './data/fetch-contact-page.json';

export const handlers = [
  http.get('*/api/catsy/fragrances', () => {
    return HttpResponse.json(fetchFragrances);
  }),
  http.get('*/api/catsy/contact-page', () => {
    return HttpResponse.json(fetchContactPage);
  }),
];
