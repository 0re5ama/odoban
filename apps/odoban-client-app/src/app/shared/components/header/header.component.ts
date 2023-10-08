import { Component } from '@angular/core';

@Component({
  selector: 'odoban-web-experience-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.scss'],
})
export class HeaderComponent {
  menu: string[] = [
    'Products',
    'Applications',
    'Scents',
    'Learn',
    'Where to Buy?'
  ]

}
