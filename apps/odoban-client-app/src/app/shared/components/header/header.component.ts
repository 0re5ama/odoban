import { Component, OnInit } from '@angular/core';
import { Router, NavigationEnd } from '@angular/router';
import { MegaMenuItem } from '@odoban-web-experience/odoban-ui-library';
import { Header } from '../../../model/header.model';
import { Select, Store } from '@ngxs/store';
import { HeaderState } from '../../../store/header/header.state';
import { CategoryState } from '../../../store/category/category.state';
import { Category } from '../../../model/category.model';
import * as HeaderActions from '../../../store/header/header.actions';
import { FragranceState } from '../../../store/fragrance/fragrance.state';
import { Fragrance } from '../../../model/fragrance.model';
import { ApplicationState } from '../../../store/application/application.state';
import { Application } from '../../../model/application.model';
import { Observable, combineLatest } from 'rxjs';
import { MenuItemModel } from '../../../model/menu-item.model';

@Component({
  selector: 'odoban-web-experience-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.scss'],
})
export class HeaderComponent implements OnInit {
  // @ts-ignore
  @Select(HeaderState.header) header$: Observable<Header>;
  // @ts-ignore
  @Select(FragranceState.fragrances) fragrances$: Observable<Fragrance[]>;
  // @ts-ignore
  @Select(ApplicationState.applications) applications$: Observable<
    Application[]
  >;
  // @ts-ignore
  @Select(CategoryState.categories) categories$: Observable<Category[]>;

  header = {} as Header;

  constructor(private router: Router, private store: Store) {
    this.initData();
  }

  initData() {
    this.store.dispatch(new HeaderActions.FetchAll());
  }

  sidebarVisible = false;
  megaMenu: MegaMenuItem[] = [];

  isHomePage = true;

  menuTheme = 'primary-button';

  private mapMegaMenu(menu: MenuItemModel) {
    if (!menu) return {} as MegaMenuItem;
    return {
      label: menu.menuItemTitle,
      img: menu.menuItemIcon?.data?.attributes?.formats?.thumbnail?.url,
      url: menu.menuItemURL,
      items: [],
    };
  }

  ngOnInit() {
    this.updateHeaderBackground(this.router.url);

    this.router.events.subscribe((event) => {
      if (event instanceof NavigationEnd) {
        this.updateHeaderBackground(event.urlAfterRedirects);
      }
    });

    combineLatest([
      this.header$,
      this.categories$,
      this.applications$,
      this.fragrances$,
    ]).subscribe(([header, categories, applications, fragrances]) => {
      this.header = header;
      this.megaMenu = [
        {
          label: header.productsLabel,
          url: '/product-home',
          items: [
            this.mapMegaMenu(header.productsItems),
            ...categories.map((cat) => ({
              label: cat.name,
              img: cat.categoryImage.data.attributes.formats.thumbnail.url,
              url: `/spray/${cat.categoryId}`,
            })),
          ],
        },
        {
          label: header.applicationsLabel,
          url: '/application-landing',
          items: [
            ...applications
              .map((app) => ({
                label: app.name,
                img: app.icon.data.attributes.formats.thumbnail.url,
                url: `/applications/${app.applicationId}`,
              }))
              .slice(0, 5),
            this.mapMegaMenu(header.applicationsItems),
          ],
        },
        {
          label: header.fragrancesLabel,
          url: '/scent-landing',
          items: [
            ...fragrances
              .map((frag) => ({
                label: frag.name,
                img: frag.icon.data.attributes.formats.thumbnail.url,
                url: `/scents/${frag.fragranceId}`,
              }))
              .slice(0, 5),
            this.mapMegaMenu(header.fragrancesItems),
          ],
        },
        {
          label: header.learnLabel,
          url: '/blog',
          items: header.learnItems?.map((item) => this.mapMegaMenu(item)) || [],
        },
        {
          label: header.whereSoldLabel,
          items: [],
          url: '/where-to-buy',
        },
      ];
    });
  }

  private updateHeaderBackground(url: string) {
    this.isHomePage = url === '/' || url === '/home';
    this.menuTheme = this.isHomePage
      ? 'primary-button'
      : 'secondary-inverse-button';
  }
}
