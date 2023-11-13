import { Component, Input } from '@angular/core';
import {TitleTextCardComponentModel} from './title-text-card.component.model';

@Component({
  selector: 'owe-title-text-card',
  templateUrl: './title-text-card.component.html',
  styleUrls: ['./title-text-card.component.scss'],
})
export class TitleTextCardComponent {

  @Input() titleTextCard: TitleTextCardComponentModel =
    {} as TitleTextCardComponentModel;
}
