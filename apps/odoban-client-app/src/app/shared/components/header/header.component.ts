import { Component, OnInit } from '@angular/core';
import { Router, NavigationEnd } from '@angular/router';
import { MegaMenuItem } from '@odoban-web-experience/odoban-ui-library';

@Component({
  selector: 'odoban-web-experience-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.scss'],
})
export class HeaderComponent implements OnInit {
  sidebarVisible = false;
  megaMenu: MegaMenuItem[] = [
    {
      label: 'Products',
      url: '/product-home',
      items: [
        {
          label: 'All Products',
          img: 'http://localhost:4200/assets/product-1.png',
          url: '/all-products',
        },
        {
          label: 'Sprays',
          img: 'http://localhost:4200/assets/product-3.png',
          url: '/spray/9251012',
        },
        {
          label: 'Gallons',
          img: 'http://localhost:4200/assets/product-4.png',
        },
        {
          label: 'Odor Absorber',
          img: 'http://localhost:4200/assets/product-5.png',
        },
        {
          label: 'Cleaners',
          img: 'http://localhost:4200/assets/product-6.png',
        },
        {
          label: 'Speciality',
          img: 'http://localhost:4200/assets/product-4.png',
        },
      ],
    },
    {
      label: 'Applications',
      url: '/application-landing',
      items: [
        {
          label: 'Pet',
          img: 'http://localhost:4200/assets/application-1.png',
        },
        {
          label: 'Bathroom',
          img: 'http://localhost:4200/assets/application-2.png',
        },
        {
          label: 'Carpet',
          img: 'http://localhost:4200/assets/application-3.png',
        },
        {
          label: 'Hard Floor',
          img: 'http://localhost:4200/assets/application-4.png',
        },
        {
          label: 'Laundry',
          img: 'http://localhost:4200/assets/application-5.png',
        },
        {
          label: '',
          img: 'http://localhost:4200/assets/application-6.png',
        },
      ],
    },
    {
      label: 'Scents',
      url: '/scent-landing',
      items: [
        {
          label: 'Eucalyptus',
          img: 'http://localhost:4200/assets/scent-1.png',
          url: '/scents',
        },
        {
          label: 'Fresh Linen',
          img: 'http://localhost:4200/assets/scent-2.png',
          url: '/scents',
        },
        {
          label: 'Lavendar',
          img: 'http://localhost:4200/assets/scent-3.png',
          url: '/scents',
        },
        {
          label: 'Citrus',
          img: 'http://localhost:4200/assets/scent-4.png',
          url: '/scents',
        },
        {
          label: 'Cotton Breeze',
          img: 'http://localhost:4200/assets/scent-5.png',
          url: '/scents',
        },
        {
          label: 'More Scents',
          img: 'http://localhost:4200/assets/scent-6.png',
          url: '/scents',
        },
      ],
    },
    {
      label: 'Learn',
      url: '/blog',
      items: [
        {
          label: 'Tips & Tricks',
          img: 'http://localhost:4200/assets/learn-1.png',
          url: '/blog',
        },
        {
          label: 'Community',
          img: 'http://localhost:4200/assets/learn-2.png',
          url: '/community',
        },
        {
          label: 'Our Story',
          img: 'http://localhost:4200/assets/learn-3.png',
          url: '/our-story',
        },
        {
          label: 'FAQs',
          img: 'http://localhost:4200/assets/learn-4.png',
          url: '/faq',
        },
        {
          label: 'Contact Us',
          img: 'http://localhost:4200/assets/learn-5.png',
          url: '/contact-us',
        },
      ],
    },
    {
      label: 'Where to Buy?',
      items: [],
      url: '/where-to-buy',
    },
  ];

  isHomePage = true;

  menuTheme = 'primary-button';

  constructor(private router: Router) {}

  ngOnInit() {
    this.updateHeaderBackground(this.router.url);

    this.router.events.subscribe((event) => {
      if (event instanceof NavigationEnd) {
        this.updateHeaderBackground(event.urlAfterRedirects);
      }
    });
  }

  private updateHeaderBackground(url: string) {
    this.isHomePage = url === '/' || url === '/home';
    this.menuTheme = this.isHomePage
      ? 'primary-button'
      : 'secondary-inverse-button';
  }
}
