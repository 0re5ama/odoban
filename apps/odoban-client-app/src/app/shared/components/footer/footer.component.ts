import { Component, ViewEncapsulation } from '@angular/core';
import { FooterState } from '../../../store/footer/footer.state';
import { Select, Store } from '@ngxs/store';
import * as FooterActions from '../../../store/footer/footer.actions';
import { ImageSize } from 'libs/odoban-ui-library/src/lib/image/image.model';
import { Footer } from '../../../model/footer.model';
import { CategoryState } from '../../../store/category/category.state';
import { Category } from '../../../model/category.model';
import { Observable, combineLatest } from 'rxjs';
import { MenuItemModel } from '../../../model/menu-item.model';
import { SocialLink } from '../../../model/social-link.model';
import { SocialLinkState } from '../../../store/social-link/social-link.state';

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
  @Select(SocialLinkState.socialLinks) socialLinks$: Observable<SocialLink[]>;
  // @ts-ignore
  @Select(CategoryState.categories) categories$: Observable<Category[]>;
  footer = {} as Footer;
  productLinks = [] as MenuItemModel[];
  socialLinks = [] as SocialLink[];
  readonly ImageSize = ImageSize;
  constructor(private store: Store) {
    this.initData();
    this.setData();
  }

  visible = false;
  showDialog() {
    //Open a form modal
    this.visible = true;
  }

  initData() {
    this.store.dispatch(new FooterActions.FetchAll());
  }

  setData() {
    this.socialLinks$.subscribe((links) => {
      this.socialLinks = links;
    });
  }

  ngOnInit(): void {
    combineLatest([this.footer$, this.categories$]).subscribe(
      ([footer, categories]) => {
        this.footer = footer;
        const cats = categories.map((x) => ({
          id: x.categoryId,
          menuItemLabel: x.name,
          menuItemURL: '/spray/' + x.categoryId,
        }));
      }
    );
  }
}
