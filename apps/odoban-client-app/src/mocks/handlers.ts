import { http, HttpResponse } from 'msw';

import * as fetchFragrances from './data/fetch-fragrances.json';

export const handlers = [
  http.get('*/api/catsy/fragrances', () => {
    console.log('Handler');
    return HttpResponse.json(fetchFragrances);
  }),
];
