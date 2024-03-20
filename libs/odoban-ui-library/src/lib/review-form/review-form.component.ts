import { Component, ViewEncapsulation } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'owe-review-form',
  templateUrl: './review-form.component.html',
  styleUrl: './review-form.component.scss',
  encapsulation: ViewEncapsulation.None,
})
export class ReviewFormComponent {
  value!: number;
}
