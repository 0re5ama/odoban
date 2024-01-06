import { Component } from '@angular/core';

@Component({
  selector: 'odoban-web-experience-footer',
  templateUrl: './footer.component.html',
  styleUrls: ['./footer.component.scss'],
})
export class FooterComponent {

  footerMenu: ({ title: string; items: string[] } | { title: string; items: string[] } | { title: string; items: string[] })[] = [{
    'title': 'Our Products',
    'items': [
      'All Products',
      'Spray',
      'Gallon',
      'Cleaners',
      'Odor Absorber',
      'Specialty']},

    {
      'title': 'Company',
      'items': [
        'Our Story',
        'The OdoShow',
        'OdoBandits',
        'Tips & Tricks',
        'Press Release']},

    {
      'title': 'Quick Links',
      'items': [
        'Careers',
        'FAQ',
        'Find a Store']}
  ]

  footerImages: string[] = [
    'assets/footer-lethal.png',
    'assets/footer-odoban.png',
    'assets/footer-nonatz.png',
    'assets/footer-petrule.png'
  ];
}
