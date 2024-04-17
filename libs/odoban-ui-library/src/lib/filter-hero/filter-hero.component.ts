import { Component, Input, ViewEncapsulation } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'owe-filter-hero',
  templateUrl: './filter-hero.component.html',
  styleUrl: './filter-hero.component.scss',
  encapsulation: ViewEncapsulation.None,
})
export class FilterHeroComponent {
  @Input() applications: string[] = [];
}
