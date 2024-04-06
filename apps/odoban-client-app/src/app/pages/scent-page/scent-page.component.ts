import { Component } from '@angular/core';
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
import * as CategoryActions from '../../store/category/category.actions';
import * as FragranceActions from '../../store/fragrance/fragrance.actions';
import * as ScentActions from '../../store/scent/scent.actions';
import { Fragrance } from '../../model/fragrance.model';
import { FragranceState } from '../../store/fragrance/fragrance.state';
import { Observable, combineLatest } from 'rxjs';
import { Scent } from '../../model/scent.model';
import { ScentState } from '../../store/scent/scent.state';
import { CategoryState } from '../../store/category/category.state';
import { Category } from '../../model/category.model';

@Component({
  selector: 'odoban-web-experience-scent-page',
  templateUrl: './scent-page.component.html',
  styleUrl: './scent-page.component.scss',
})
export class ScentPageComponent {
  // @ts-ignore
  @Select(CategoryState.categories) categories$: Observable<Category[]>;
  // @ts-ignore
  @Select(ScentState.scent) scentPage$: Observable<Scent>;
  // @ts-ignore
  @Select(FragranceState.fragrances) fragrances$: Observable<Fragrance[]>;
  scentPage = {} as Scent;
  fragrances = [] as Fragrance[];
  fragranceId: number = 0;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private store: Store
  ) {
    this.initData();
    this.setData();
  }

  initData() {
    this.store.dispatch(new CategoryActions.FetchAll());
    this.store.dispatch(new FragranceActions.FetchAll());
  }

  setData() {
    const id = this.route.snapshot.paramMap.get('id');
    this.fragranceId = id ? +id : this.fragrances[0].fragranceId;

    this.scentPage$.subscribe((scent: Scent) => {
      this.scentPage = scent;
      this.sidebar.title = scent.sideMenuLabel;
    });

    this.fragrances$.subscribe((fragrances: Fragrance[]) => {
      this.store.dispatch(new ScentActions.FetchAll());
      this.fragrances = fragrances;
      this.sidebar.options = this.fragrances.map((scent) => ({
        id: scent.fragranceId,
        title: scent.name,
        url: '',
      }));
    });
  }

  loadScent(fragranceId: number) {
    this.fragranceId = fragranceId;
    this.sidebar.activeOption = this.fragranceId;
    this.sidebar.bgColor =
      this.fragrances.find((scent) => scent.fragranceId == this.fragranceId)
        ?.color || '#000';

    const scent = this.fragrances.find(
      (scent) => scent.fragranceId == this.fragranceId
    );

    this.productOptions = (scent?.products?.data || []).map((prod) => ({
      imageUrl:
        prod.attributes.productImage.data.attributes.formats.thumbnail.url,
      title: prod.attributes.title,
      actionButtonLabel: this.scentPage.productLinkButtonLabel,
      bgColor: scent?.color,
    }));

    this.scentProductCard = {
      title: scent?.name || '',
      text: scent?.description || '',
      bgImageUrl: scent?.pageBannerImage?.data?.attributes?.url || '',
      pageBackgroundArt: scent?.pageBackgroundArt?.data?.attributes?.url || '',
      bgColor: scent?.color || '',
      fontColor: '#ffffff',
    };
    this.sidebar.bgColor = scent?.color || '';
  }

  carouselOptions: CarouselComponentModel = {
    carouselOption: CarouselOption.PRODUCT_CARD,
    cards: [],
  };

  carouselImage: CarouselComponentModel = {
    carouselOption: CarouselOption.IMAGE_CARD,
    images: [
      {
        image: 'assets/walmart.png',
      },
      {
        image: 'assets/home-depot.png',
      },
      {
        image: 'assets/sams-club.png',
      },
      {
        image: 'assets/ace-hardware.png',
      },
      {
        image: 'assets/dollar-general.png',
      },
    ],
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

  ngOnInit(): void {
    combineLatest([this.route.params, this.fragrances$]).subscribe(
      ([params, fragrances]) => {
        const fragranceId: number = params['id'];
        this.loadScent(fragranceId);
      }
    );

    combineLatest([this.categories$, this.scentPage$]).subscribe(
      ([categories, scentPage]) => {
        if (!categories || categories.length == 0) return;
        let cards = [
          {
            title: scentPage.productSlider.allProductsLabel,
            imageUrl:
              scentPage.productSlider.allProductsImage.data.attributes
                .formats.thumbnail.url,
          },
        ];
        categories.forEach((cat) => {
          cards.push({
            title: cat.name,
            imageUrl:
              cat.categoryImage?.data?.attributes?.formats?.thumbnail?.url ??
              '',
          });
        });
        this.carouselOptions.cards = cards;
      }
    );
  }

  onSelect: SidebarClickHandler = (id) => {
    this.fragranceId = id;
    this.router.navigate(['scents', id]);
  };
}
