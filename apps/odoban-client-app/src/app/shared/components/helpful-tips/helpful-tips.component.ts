import { Component, Input } from '@angular/core';
import { PostCategoryModel } from '../../../model/blog.model';

@Component({
  selector: 'odoban-web-experience-helpful-tips',
  templateUrl: './helpful-tips.component.html',
  styleUrl: './helpful-tips.component.scss',
})
export class HelpfulTipsComponent {
  @Input() cardData = {} as PostCategoryModel;
}
