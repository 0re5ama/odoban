import { Component, ViewEncapsulation } from '@angular/core';
import { AccordionComponentModel } from 'libs/odoban-ui-library/src/lib/accordion/accordion.component.model';
import { FAQ, FAQModel } from '../../model/faq.model';
import { Select, Store } from '@ngxs/store';
import * as FAQActions from '../../store/faq/faq.actions';
import { FAQState } from '../../store/faq/faq.state';

@Component({
  selector: 'odoban-web-experience-faq-page',
  templateUrl: './faq-page.component.html',
  styleUrls: ['./faq-page.component.scss'],
  encapsulation: ViewEncapsulation.None,
})
export class FaqPageComponent {
  // @ts-ignore
  @Select(FAQState.faq) faq$: Observable<FAQ>;
  faq = {} as FAQ;
  constructor(private store: Store) {
    this.initData();
    this.setData();
  }
  initData() {
    this.store.dispatch(new FAQActions.FetchAll());
  }

  setData() {
    this.faq$.subscribe((faq: FAQ) => {
      this.faq = faq;
      this.faqs = faq.faqs.data.map(this.accordionMap);
    });
  }

  accordionMap(faqItem: FAQModel): AccordionComponentModel {
    return {
      header: faqItem.attributes.title,
      content: faqItem.attributes.description,
    };
  }

  faqs: AccordionComponentModel[] = [];
}
