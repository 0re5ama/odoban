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
  http.get('*/api/catsy/products', async () => {
    const data = await fetch(`mocks/data/fetch-products.json`).then(
      (response) => response.json()
    );
    return HttpResponse.json(data);
  }),
  http.get('*/api/catsy/fragrances', async () => {
    const data = await fetch(`mocks/data/fetch-fragrances.json`).then(
      (response) => response.json()
    );
    return HttpResponse.json(data);
  }),
  http.get('*/api/catsy/applications', async () => {
    const data = await fetch(`mocks/data/fetch-applications.json`).then(
      (response) => response.json()
    );
    return HttpResponse.json(data);
  }),
  http.get('*/api/catsy/where-solds', async () => {
    const data = await fetch(`mocks/data/fetch-where-solds.json`).then(
      (response) => response.json()
    );
    return HttpResponse.json(data);
  }),
  http.get('*/api/catsy/main-categories', async () => {
    const data = await fetch(`mocks/data/fetch-main-categories.json`).then(
      (response) => response.json()
    );
    return HttpResponse.json(data);
  }),
  http.get('*/api/catsy/types', async () => {
    const data = await fetch(`mocks/data/fetch-types.json`).then(
      (response) => response.json()
    );
    return HttpResponse.json(data);
  }),
  http.get('*/api/catsy/labels', async () => {
    const data = await fetch(`mocks/data/fetch-labels.json`).then(
      (response) => response.json()
    );
    return HttpResponse.json(data);
  }),
  http.get('*/api/catsy/product-benefits', async () => {
    const data = await fetch(`mocks/data/fetch-product-benefits.json`).then(
      (response) => response.json()
    );
    return HttpResponse.json(data);
  }),
  http.get('*/api/social-links', async () => {
    const data = await fetch(`mocks/data/fetch-social-links.json`).then(
      (response) => response.json()
    );
    return HttpResponse.json(data);
  }),
  http.get('*/api/posts', async () => {
    const data = await fetch(`mocks/data/fetch-posts.json`).then(
      (response) => response.json()
    );
    return HttpResponse.json(data);
  }),
  http.get('*/api/post-categories', async () => {
    const data = await fetch(`mocks/data/fetch-post-categories.json`).then(
      (response) => response.json()
    );
    return HttpResponse.json(data);
  }),
  http.get('*/api/faqs', async () => {
    const data = await fetch(`mocks/data/fetch-faqs.json`).then(
      (response) => response.json()
    );
    return HttpResponse.json(data);
  }),
  http.get('*/api/exclusion', async () => {
    const data = await fetch(`mocks/data/fetch-exclusion.json`).then(
      (response) => response.json()
    );
    return HttpResponse.json(data);
  }),
  http.get('*/api/sort', async () => {
    const data = await fetch(`mocks/data/fetch-sort.json`).then(
      (response) => response.json()
    );
    return HttpResponse.json(data);
  }),
  http.get('*/api/header', async () => {
    const data = await fetch(`mocks/data/fetch-header.json`).then(
      (response) => response.json()
    );
    return HttpResponse.json(data);
  }),
  http.get('*/api/footer', async () => {
    const data = await fetch(`mocks/data/fetch-footer.json`).then(
      (response) => response.json()
    );
    return HttpResponse.json(data);
  }),
  http.get('*/api/reviews', async () => {
    const data = await fetch(`mocks/data/fetch-reviews.json`).then(
      (response) => response.json()
    );
    return HttpResponse.json(data);
  }),
  http.get('*/api/personalization', async () => {
    const data = await fetch(`mocks/data/fetch-personalization.json`).then(
      (response) => response.json()
    );
    return HttpResponse.json(data);
  }),
  http.get('*/api/contact-page', async () => {
    const data = await fetch(`mocks/data/fetch-contact-page.json`).then(
      (response) => response.json()
    );
    return HttpResponse.json(data);
  }),
  http.get('*/api/fan-page', async () => {
    const data = await fetch(`mocks/data/fetch-fan-page.json`).then(
      (response) => response.json()
    );
    return HttpResponse.json(data);
  }),
  http.get('*/api/community-page', async () => {
    const data = await fetch(`mocks/data/fetch-community-page.json`).then(
      (response) => response.json()
    );
    return HttpResponse.json(data);
  }),
  http.get('*/api/where-sold-page', async () => {
    const data = await fetch(`mocks/data/fetch-where-sold-page.json`).then(
      (response) => response.json()
    );
    return HttpResponse.json(data);
  }),
  http.get('*/api/media-page', async () => {
    const data = await fetch(`mocks/data/fetch-media-page.json`).then(
      (response) => response.json()
    );
    return HttpResponse.json(data);
  }),
  http.get('*/api/scent-landing-page', async () => {
    const data = await fetch(`mocks/data/fetch-scent-landing-page.json`).then(
      (response) => response.json()
    );
    return HttpResponse.json(data);
  }),
  http.get('*/api/application-landing-page', async () => {
    const data = await fetch(`mocks/data/fetch-application-landing-page.json`).then(
      (response) => response.json()
    );
    return HttpResponse.json(data);
  }),
  http.get('*/api/about-page', async () => {
    const data = await fetch(`mocks/data/fetch-about-page.json`).then(
      (response) => response.json()
    );
    return HttpResponse.json(data);
  }),
  http.get('*/api/products-landing-page', async () => {
    const data = await fetch(`mocks/data/fetch-products-landing-page.json`).then(
      (response) => response.json()
    );
    return HttpResponse.json(data);
  }),
  http.get('*/api/faq-page', async () => {
    const data = await fetch(`mocks/data/fetch-faq-page.json`).then(
      (response) => response.json()
    );
    return HttpResponse.json(data);
  }),
  http.get('*/api/scent-page', async () => {
    const data = await fetch(`mocks/data/fetch-scent-page.json`).then(
      (response) => response.json()
    );
    return HttpResponse.json(data);
  }),
  http.get('*/api/home-page', async () => {
    const data = await fetch(`mocks/data/fetch-home-page.json`).then(
      (response) => response.json()
    );
    return HttpResponse.json(data);
  }),
  http.get('*/api/applications-page', async () => {
    const data = await fetch(`mocks/data/fetch-applications-page.json`).then(
      (response) => response.json()
    );
    return HttpResponse.json(data);
  }),
  http.get('*/api/main-categories-page', async () => {
    const data = await fetch(`mocks/data/fetch-main-categories-page.json`).then(
      (response) => response.json()
    );
    return HttpResponse.json(data);
  }),
  http.get('*/api/blog-page', async () => {
    const data = await fetch(`mocks/data/fetch-blog-page.json`).then(
      (response) => response.json()
    );
    return HttpResponse.json(data);
  }),
  http.get('*/api/product-page', async () => {
    const data = await fetch(`mocks/data/fetch-product-page.json`).then(
      (response) => response.json()
    );
    return HttpResponse.json(data);
  }),
  http.get('*/api/fuzzy-search', async () => {
    const data = await fetch(`mocks/data/fetch-fuzzy-search.json`).then(
      (response) => response.json()
    );
    return HttpResponse.json(data);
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
    pdf: 'application/pdf'
  };

  if (extension && contentTypeMap[extension]) {
    return contentTypeMap[extension];
  }

  return 'application/octet-stream';
};
