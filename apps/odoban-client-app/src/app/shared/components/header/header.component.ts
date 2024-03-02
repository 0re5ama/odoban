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
          label: 'Pet',
          img: 'http://localhost:4200/assets/products/all-products.png',
        },
        {
          label: 'Bathroom',
          img: 'http://localhost:4200/assets/products/all-products.png',
        },
        {
          label: 'Carpet',
          img: 'http://localhost:4200/assets/products/all-products.png',
        },
      ],
    },
    {
      label: 'Applications',
      items: [
        {
          label: 'Pet',
          img: 'http://localhost:4200/assets/products/all-products.png',
        },
        {
          label: 'Bathroom',
          img: 'http://localhost:4200/assets/products/all-products.png',
        },
        {
          label: 'Carpet',
          img: 'http://localhost:4200/assets/products/all-products.png',
        },
        {
          label: 'Hard Floor',
          img: 'http://localhost:4200/assets/products/all-products.png',
        },
      ],
    },
    {
      label: 'Scents',
      items: [
        {
          label: 'Pet',
          img: 'http://localhost:4200/assets/products/all-products.png',
        },
        {
          label: 'Bathroom',
          img: 'http://localhost:4200/assets/products/all-products.png',
        },
        {
          label: 'Carpet',
          img: 'http://localhost:4200/assets/products/all-products.png',
        },
        {
          label: 'Hard Floor',
          img: 'http://localhost:4200/assets/products/all-products.png',
        },
      ],
    },
    {
      label: 'Learn',
      items: [
        {
          label: 'Pet',
          img: 'http://localhost:4200/assets/products/all-products.png',
        },
        {
          label: 'Bathroom',
          img: 'http://localhost:4200/assets/products/all-products.png',
        },
        {
          label: 'Carpet',
          img: 'http://localhost:4200/assets/products/all-products.png',
        },
        {
          label: 'Hard Floor',
          img: 'http://localhost:4200/assets/products/all-products.png',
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
