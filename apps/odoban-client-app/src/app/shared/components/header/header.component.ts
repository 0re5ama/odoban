import { Component, OnInit } from '@angular/core';
import { Router, NavigationEnd } from '@angular/router';
import { MenuItem } from 'primeng/api';

@Component({
  selector: 'odoban-web-experience-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.scss'],
})
export class HeaderComponent implements OnInit {
  menu: MenuItem[] = [
    { label: 'Products', url: '/home' },
    { label: 'Applications', url: '/home' },
    { label: 'Scents', url: '/scents' },
    { label: 'Learn', url: '/home' },
    { label: 'Where to Buy?', url: '/where-to-buy' },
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
