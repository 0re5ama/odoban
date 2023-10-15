import { Component, OnInit } from '@angular/core';
import { Router, NavigationEnd } from '@angular/router';

@Component({
  selector: 'odoban-web-experience-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.scss'],
})
export class HeaderComponent implements OnInit {
  menu: string[] = [
    'Products',
    'Applications',
    'Scents',
    'Learn',
    'Where to Buy?',
  ];

  isHomePage = true;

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
    this.isHomePage = url === '/' || url === '/home'; // Adjust as per your route for the home page
  }
}
