import { Component } from '@angular/core';
import { FooterLinkModel } from './footer-link.model';

@Component({
  selector: 'odoban-web-experience-footer',
  templateUrl: './footer.component.html',
  styleUrls: ['./footer.component.scss'],
})
export class FooterComponent {
  footerMenu: (
    | { title: string; items: FooterLinkModel[] }
    | { title: string; items: FooterLinkModel[] }
    | { title: string; items: FooterLinkModel[] }
  )[] = [
    {
      title: 'Our Products',
      items: [
        {
          title: 'All Products',
          url: '/all-products',
        },
        {
          title: 'Spray',
          url: '/spray',
        },
        {
          title: 'Gallon',
          url: '#',
        },
        {
          title: 'Cleaners',
          url: '#',
        },
        {
          title: 'Odor Absorber',
          url: '#',
        },
        {
          title: 'Specialty',
          url: '#',
        },
      ],
    },
    {
      title: 'Company',
      items: [
        {
          title: 'Our Story',
          url: '/our-story',
        },
        {
          title: 'The OdoShow',
          url: '/odoshow',
        },
        {
          title: 'OdoBandits',
          url: '/odobandits',
        },
        {
          title: 'Tips & Tricks',
          url: '/blog',
        },
        {
          title: 'Press Release',
          url: '#',
        },
      ],
    },
    {
      title: 'Quick Links',
      items: [
        {
          title: 'Careers',
          url: '#',
        },
        {
          title: 'FAQ',
          url: '/faq',
        },
        {
          title: 'Find a Store',
          url: '#',
        },
      ],
    },
  ];

  footerImages: string[] = [
    'assets/footer-lethal.png',
    'assets/footer-odoban.png',
    'assets/footer-nonatz.png',
    'assets/footer-petrule.png',
  ];
}
