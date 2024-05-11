import { Component, OnInit } from '@angular/core';
import { Store } from '@ngxs/store';
import * as ExclusionActions from './store/exclusion/exclusion.actions';
import * as SortActions from './store/sort/sort.actions';
import * as FragranceActions from './store/fragrance/fragrance.actions';
import * as ApplicationActions from './store/application/application.actions';
import * as LabelActions from './store/label/label.actions';
import * as TypeActions from './store/type/type.actions';
import * as ProductBenefitActions from './store/product-benefit/product-benefit.actions';
import * as WhereSoldActions from './store/where-sold/where-sold.actions';
import * as CategoryActions from './store/category/category.actions';
import * as FooterActions from './store/footer/footer.actions';
import * as SocialLinkActions from './store/social-link/social-link.actions';
import * as BlogActions from './store/blog/blog.actions';

@Component({
  standalone: false,
  selector: 'odoban-web-experience-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss'],
})
export class AppComponent implements OnInit {
  constructor(private store: Store) {}

  ngOnInit(): void {
    this.store.dispatch(new ExclusionActions.FetchAll());
    this.store.dispatch(new SortActions.FetchAll());
    this.store.dispatch(new FragranceActions.FetchAll());
    this.store.dispatch(new ApplicationActions.FetchAll());
    this.store.dispatch(new LabelActions.FetchAll());
    this.store.dispatch(new TypeActions.FetchAll());
    this.store.dispatch(new ProductBenefitActions.FetchAll());
    this.store.dispatch(new WhereSoldActions.FetchAll());
    this.store.dispatch(new CategoryActions.FetchAll());
    this.store.dispatch(new FooterActions.FetchAll());
    this.store.dispatch(new SocialLinkActions.FetchAll());
    this.store.dispatch(new BlogActions.FetchAllPosts());
  }
}
