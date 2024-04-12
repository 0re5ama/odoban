import { Component, Input } from '@angular/core';

@Component({
  selector: 'owe-search-bar',
  templateUrl: './search-bar.component.html',
  styleUrls: ['./search-bar.component.scss'],
})
export class SearchBarComponent {
  @Input() placeholder: string = "Search";
}
