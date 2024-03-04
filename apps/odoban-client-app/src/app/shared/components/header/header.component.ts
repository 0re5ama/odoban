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
      items: [
        {
          label: 'All Products',
          img: 'http://localhost:4200/assets/product-1.png',
        },
        {
          label: 'Sprays',
          img: 'http://localhost:4200/assets/product-3.png',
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
      items: [
        {
          label: 'Eucalyptus',
          img: 'http://localhost:4200/assets/scent-1.png',
        },
        {
          label: 'Fresh Linen',
          img: 'http://localhost:4200/assets/scent-2.png',
        },
        {
          label: 'Lavendar',
          img: 'http://localhost:4200/assets/scent-3.png',
        },
        {
          label: 'Citrus',
          img: 'http://localhost:4200/assets/scent-4.png',
        },
        {
          label: 'Cotton Breeze',
          img: 'http://localhost:4200/assets/scent-5.png',
        },
        {
          label: 'More Scents',
          img: 'http://localhost:4200/assets/scent-6.png',
        },
      ],
    },
    {
      label: 'Learn',
      items: [
        {
          label: 'Tips & Tricks',
          img: 'http://localhost:4200/assets/learn-1.png',
        },
        {
          label: 'Comunity',
          img: 'http://localhost:4200/assets/learn-2.png',
        },
        {
          label: 'Our Story',
          img: 'http://localhost:4200/assets/learn-3.png',
        },
        {
          label: 'FAQs',
          img: 'http://localhost:4200/assets/learn-4.png',
        },
        {
          label: 'Contact Us',
          img: 'http://localhost:4200/assets/learn-5.png',
        },
      ],
    },
    {
      label: 'Where to Buy?',
      items: [],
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
