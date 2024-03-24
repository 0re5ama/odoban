import { http, HttpResponse } from 'msw';

export const handlers = [
  http.get('*/uploads/:imageName', async ({ params }) => {
    const { imageName } = params;

    const imageNameString = Array.isArray(imageName) ? imageName[0] : imageName;

    const buffer = await fetch(`mocks/images/${imageNameString}`).then(
      (response) => response.arrayBuffer()
    );

    const contentType = determineContentType(imageNameString);

    return HttpResponse.arrayBuffer(buffer, {
      headers: {
        'Content-Type': contentType,
      },
    });
  }),
  http.get('*/api/catsy/fragrances', async () => {
    const data = await fetch(`mocks/data/fetch-fragrances.json`).then(
      (response) => response.json()
    );
    return HttpResponse.json(data);
  }),
  http.get('*/api/catsy/contact-page', async () => {
    const data = await fetch(`mocks/data/fetch-contact-page.json`).then(
      (response) => response.json()
    );
    return HttpResponse.json(data);
  }),
  http.get('*/api/fan-page', () => {
    return HttpResponse.json(fetchFanPage);
  }),
  http.get('*/api/community-page', () => {
    return HttpResponse.json(fetchCommunityPage);
  }),
];

const determineContentType = (imageName: string) => {
  const extension = imageName?.split('.')?.pop()?.toLowerCase();

  const contentTypeMap: { [key: string]: string } = {
    jpg: 'image/jpeg',
    jpeg: 'image/jpeg',
    png: 'image/png',
    gif: 'image/gif',
    tiff: 'image/tiff',
    webp: 'image/webp',
  };

  if (extension && contentTypeMap[extension]) {
    return contentTypeMap[extension];
  }

  return 'application/octet-stream';
};
