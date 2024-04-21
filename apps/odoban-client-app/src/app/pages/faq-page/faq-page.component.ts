import { Component, ViewEncapsulation } from '@angular/core';
import { AccordionComponentModel } from 'libs/odoban-ui-library/src/lib/accordion/accordion.component.model';
import { FaqPage} from '../../model/faq-page.model';
import { Faq } from '../../model/faq.model'
import { Select, Store } from '@ngxs/store';
import * as FaqPageActions from '../../store/faq-page/faq-page.actions';
import * as FaqActions from '../../store/faq/faq.actions';
import { FaqPageState } from '../../store/faq-page/faq-page.state';
import { FaqState } from '../../store/faq/faq.state';
import { Observable } from 'rxjs';

@Component({
  selector: 'odoban-web-experience-faq-page-page',
  templateUrl: './faq-page.component.html',
  styleUrls: ['./faq-page.component.scss'],
  encapsulation: ViewEncapsulation.None,
})
export class FaqPageComponent {
  // @ts-ignore
  @Select(FaqPageState.faqPage) faqPage$: Observable<FaqPage>;
  // @ts-ignore
  @Select(FaqState.faqs) faqs$: Observable<Faq[]>;
  faqPage = {} as FaqPage;
  faqAccordion: AccordionComponentModel[] = [];
  constructor(private store: Store) {
    this.initData();
    this.setData();
  }
  initData() {
    this.store.dispatch(new FaqPageActions.FetchAll());
    this.store.dispatch(new FaqActions.FetchAll());
  }

  setData() {
    this.faqPage$.pipe().subscribe((faq: FaqPage) => {
      this.faqPage = faq;
    });
    this.faqs$.pipe().subscribe((faqs: Faq[]) => {
      this.faqAccordion = faqs.map(faq => {
        return {
          header: faq.title,
          content: faq.description,
        }
      })
    });
  }
}
