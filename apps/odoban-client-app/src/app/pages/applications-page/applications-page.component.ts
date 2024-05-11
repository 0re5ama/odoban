import { Component, ViewEncapsulation } from '@angular/core';
import {
  CarouselComponentModel,
  CarouselOption,
  TitleTextCardComponentModel,
  ProductCardComponentModel,
  SidebarComponentModel,
  SidebarClickHandler,
} from '@odoban-web-experience/odoban-ui-library';
import { ActivatedRoute, Router } from '@angular/router';
import { Select, Store } from '@ngxs/store';
import * as ApplicationPageActions from '../../store/application-page/application-page.actions';
import { Application } from '../../model/application.model';
import { ApplicationState } from '../../store/application/application.state';
import { Observable, combineLatest } from 'rxjs';
import { ApplicationPageState } from '../../store/application-page/application-page.state';
import { ApplicationPage } from '../../model/application-page.model';
import { CategoryState } from '../../store/category/category.state';
import { Category } from '../../model/category.model';
import { Post, PostCategory } from '../../model/blog.model';
import { BlogState } from '../../store/blog/blog.state';

@Component({
  selector: 'odoban-web-experience-applications-page',
  templateUrl: './applications-page.component.html',
  styleUrl: './applications-page.component.scss',
  encapsulation: ViewEncapsulation.None,
})
export class ApplicationsPageComponent {
  // @ts-ignore
  @Select(CategoryState.categories) categories$: Observable<Category[]>;
  @Select(ApplicationPageState.applicationPage)
  // @ts-ignore
  applicationPage$: Observable<ApplicationPage>;
  // @ts-ignore
  @Select(ApplicationState.applications) applications$: Observable<
    Application[]
  >;
  // @ts-ignore
  @Select(BlogState.posts) posts$: Observable<Post[]>;

  applicationPage = {} as ApplicationPage;
  applications = [] as Application[];
  applicationId: number = 0;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private store: Store
  ) {
    this.setData();
  }

  setData() {
    const id = this.route.snapshot.paramMap.get('id');
    this.applicationId = id ? +id : this.applications[0].applicationId;

    this.applicationPage$.subscribe((applicationPage: ApplicationPage) => {
      if (!applicationPage.blog) return;
      this.applicationPage = applicationPage;
      this.sidebar.title = applicationPage.sideMenuLabel;
    });

    this.posts$.subscribe((posts) => {
      this.posts = posts;
    });

    this.applications$.subscribe((applications: Application[]) => {
      this.store.dispatch(new ApplicationPageActions.FetchAll());
      this.applications = applications.filter(
        (x) => x.icon.data && x.products.data.length > 0
      );
      this.sidebar.options = this.applications.map((application) => ({
        id: application.applicationId,
        title: application.name,
        url: '',
      }));
      this.sidebar.activeOption = this.applicationId;
      this.sidebar.bgColor =
        this.applications.find(
          (application) => application.applicationId == this.applicationId
        )?.color || '#000';
      this.onSelect(this.sidebar.activeOption);
    });
  }

  carouselOptions: CarouselComponentModel = {
    carouselOption: CarouselOption.PRODUCT_CARD,
    cards: [],
  };

  scentProductCard: TitleTextCardComponentModel = {
    title: 'Lavender Scents',
    text: '<p>The aroma of eucalyptus is described as fresh, clean, and invigorating, with hints of mint and citrus. It is a well-known fragrance that is often associated with promoting wellness and clarity.</p><p>When used in air freshener products, eucalyptus can create a refreshing and energizing atmosphere in the surrounding environment. The scent of eucalyptus is believed to have numerous benefits, including promoting respiratory health, relieving stress, and improving mental focus.</p>',
    bgImageUrl: 'assets/lavender-card-background.jpeg',
    bgColor: '#601C87',
    fontColor: '#ffffff',
  };

  productOptions = [] as ProductCardComponentModel[];

  sidebar: SidebarComponentModel = {
    title: '',
    activeOption: 0,
    options: [],
    bgColor: '',
  };

  loadApplication(appId: number) {
    this.applicationId = appId;
    const scent = this.applications.find(
      (scent) => scent.applicationId == this.applicationId
    );
    this.productOptions = (scent?.products?.data || []).map((prod) => ({
      imageUrl:
        prod.attributes.productImage.data.attributes.formats.thumbnail.url,
      title: prod.attributes.title,
      actionButtonLabel: this.applicationPage.productLinkButtonLabel,
      bgColor: scent?.color,
      link: ['products', prod.id],
    }));

    this.scentProductCard = {
      title: scent?.name || '',
      text: scent?.description || '',
      bgImageUrl: scent?.image?.data?.attributes?.url || '',
      pageBackgroundArt: scent?.pageBackgroundArt?.data?.attributes?.url || '',
      bgColor: scent?.color || '',
      fontColor: '#ffffff',
    };
    this.sidebar.bgColor = scent?.color || '';
  }

  ngOnInit(): void {
    combineLatest([this.route.params, this.applicationPage$]).subscribe(
      ([params, applicationPage]) => {
        const appId: number = params['id'];
        this.loadApplication(appId);
      }
    );

    combineLatest([this.categories$, this.applicationPage$]).subscribe(
      ([categories, applicationPage]) => {
        if (!applicationPage || !categories || categories.length == 0) return;
        const cards: ProductCardComponentModel[] = [
          {
            title: applicationPage.productSlider
              ? applicationPage.productSlider.allProductsLabel
              : '',
            imageUrl: applicationPage.productSlider
              ? applicationPage.productSlider.allProductsImage.data.attributes
                  .formats.thumbnail.url
              : '',
            link: ['all-products'],
          },
        ];
        categories.forEach((cat) => {
          cards.push({
            title: cat.name,
            imageUrl:
              cat.categoryImage?.data?.attributes?.formats?.thumbnail?.url ??
              '',
            link: ['categories', cat.categoryId],
          });
        });
        this.carouselOptions.cards = cards;
      }
    );
  }

  onSelect: SidebarClickHandler = (id) => {
    this.applicationId = id;
    this.router.navigate(['applications', id]);
  };

  posts = [] as Post[];
}
