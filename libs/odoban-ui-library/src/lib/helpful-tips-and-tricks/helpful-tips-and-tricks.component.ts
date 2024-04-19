import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Post } from './helpful-tips-and-tricks.component.model';
import { ImageSize } from '../image/image.model';

@Component({
  selector: 'owe-helpful-tips-and-tricks',
  templateUrl: './helpful-tips-and-tricks.component.html',
  styleUrl: './helpful-tips-and-tricks.component.scss',
})
export class HelpfulTipsAndTricksComponent {
  @Input() post = {} as Post;
  readonly ImageSize = ImageSize;
}
