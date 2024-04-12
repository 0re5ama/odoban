import { Component, ViewEncapsulation } from '@angular/core';
import { FooterLinkModel } from './footer-link.model';
import { FooterState } from '../../../store/footer/footer.state';
import { Select, Store } from '@ngxs/store';
import * as FooterActions from '../../../store/footer/footer.actions';
import { ImageSize } from 'libs/odoban-ui-library/src/lib/image/image.model';
import { Footer, MenuItemModel } from '../../../model/footer.model';
import { CategoryState } from '../../../store/category/category.state';
import { Category } from '../../../model/category.model';
import { Observable, combineLatest } from 'rxjs';

@Component({
  selector: 'odoban-web-experience-footer',
  templateUrl: './footer.component.html',
  styleUrls: ['./footer.component.scss'],
  encapsulation: ViewEncapsulation.None,
})
export class FooterComponent {
  // @ts-ignore
  @Select(FooterState.footer) footer$: Observable<Footer>;
  // @ts-ignore
  @Select(CategoryState.categories) categories$: Observable<Category[]>;
  footer = {} as Footer;
  productLinks = [] as MenuItemModel[];
  readonly ImageSize = ImageSize;
  constructor(private store: Store) {
    this.initData();
  }
  initData() {
    console.log('this is the footer');
    this.store.dispatch(new FooterActions.FetchAll());
  }

  ngOnInit(): void {
    combineLatest([this.footer$, this.categories$]).subscribe(
      ([footer, categories]) => {
        this.footer = footer;
        const cats = categories.map((x) => ({
          id: x.categoryId,
          menuItemTitle: x.name,
          menuItemURL: '/spray/' + x.categoryId,
        }));
        this.productLinks = [...this.footer.products, ...cats];
      }
    );
  }
}
