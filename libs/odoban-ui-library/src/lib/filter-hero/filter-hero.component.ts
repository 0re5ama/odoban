import { Component, Input, ViewEncapsulation } from '@angular/core';
import { HeroFilter } from './filter-hero.component.model';

@Component({
  selector: 'owe-filter-hero',
  templateUrl: './filter-hero.component.html',
  styleUrl: './filter-hero.component.scss',
  encapsulation: ViewEncapsulation.None,
})
export class FilterHeroComponent {
  @Input() applications: HeroFilter[] = [];

  @Input() filter = () => {};

  clear = () => {
    this.applications.forEach((x) => {
      x.selected = false;
    });
    this.filter();
  };
}
