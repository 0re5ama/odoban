import { Component } from '@angular/core';
import {
  CarouselComponentModel,
  CarouselOption,
  TitleTextCardComponentModel,
  ProductCardComponentModel,
  SidebarComponentModel,
  SidebarClickHandler,
} from '@odoban-web-experience/odoban-ui-library';
import { ScentService } from '../../services/scent.service';
import { ActivatedRoute, Router } from '@angular/router';
import { Select, Store } from '@ngxs/store';
import * as FragranceActions from '../../store/fragrance/fragrance.actions';
import { Fragrance } from '../../model/fragrance.model';
import { FragranceState } from '../../store/fragrance/fragrance.state';
import { Observable } from 'rxjs';

@Component({
  selector: 'odoban-web-experience-scent-page',
  templateUrl: './scent-page.component.html',
  styleUrl: './scent-page.component.scss',
})
export class ScentPageComponent {
  // @ts-ignore
  @Select(FragranceState.fragrances) fragrances$: Observable<Fragrance[]>;
  fragrances = [] as Fragrance[];
  fragranceId: number = 0;

  constructor(
    private scentService: ScentService,
    private route: ActivatedRoute,
    private router: Router,
    private store: Store
  ) {
    this.initData();
    this.setData();
  }

  initData() {
    this.store.dispatch(new FragranceActions.FetchAll());
  }

  setData() {
    const id = this.route.snapshot.paramMap.get('id');
    this.fragranceId = id ? +id : this.fragrances[0].fragranceId;

    this.fragrances$.subscribe((fragrances: Fragrance[]) => {
      this.fragrances = fragrances;
      this.sidebar.options = this.fragrances.map((scent) => ({
        id: scent.fragranceId,
        title: scent.name,
        url: '',
      }));
      this.sidebar.activeOption = this.fragranceId;
      this.sidebar.bgColor =
        this.fragrances.find((scent) => scent.fragranceId == this.fragranceId)
          ?.color || '#000';
      this.onSelect(this.sidebar.activeOption);
    });
  }

  carouselOptions: CarouselComponentModel = {
    carouselOption: CarouselOption.PRODUCT_CARD,
    cards: [
      {
        imageUrl: '',
        title: 'Product A',
      },
      {
        imageUrl:
          'http://2.bp.blogspot.com/-YXli7ZMOgVY/WBl_P5ervcI/AAAAAAAAA1g/vSXn_ZU6OZ4Bi45uEgoXfn64TsLfxVz7wCK4B/s1600/SPRAY-BOTTLE.png',
        title: 'Product B',
      },
      {
        imageUrl:
          'http://2.bp.blogspot.com/-YXli7ZMOgVY/WBl_P5ervcI/AAAAAAAAA1g/vSXn_ZU6OZ4Bi45uEgoXfn64TsLfxVz7wCK4B/s1600/SPRAY-BOTTLE.png',
        title: 'Product C',
      },
      {
        imageUrl:
          'http://2.bp.blogspot.com/-YXli7ZMOgVY/WBl_P5ervcI/AAAAAAAAA1g/vSXn_ZU6OZ4Bi45uEgoXfn64TsLfxVz7wCK4B/s1600/SPRAY-BOTTLE.png',
        title: 'Product D',
      },
      {
        imageUrl:
          'http://2.bp.blogspot.com/-YXli7ZMOgVY/WBl_P5ervcI/AAAAAAAAA1g/vSXn_ZU6OZ4Bi45uEgoXfn64TsLfxVz7wCK4B/s1600/SPRAY-BOTTLE.png',
        title: 'Product E',
      },
      {
        imageUrl:
          'http://2.bp.blogspot.com/-YXli7ZMOgVY/WBl_P5ervcI/AAAAAAAAA1g/vSXn_ZU6OZ4Bi45uEgoXfn64TsLfxVz7wCK4B/s1600/SPRAY-BOTTLE.png',
        title: 'Product F',
      },
      {
        imageUrl:
          'http://2.bp.blogspot.com/-YXli7ZMOgVY/WBl_P5ervcI/AAAAAAAAA1g/vSXn_ZU6OZ4Bi45uEgoXfn64TsLfxVz7wCK4B/s1600/SPRAY-BOTTLE.png',
        title: 'Product G',
      },
      {
        imageUrl:
          'http://2.bp.blogspot.com/-YXli7ZMOgVY/WBl_P5ervcI/AAAAAAAAA1g/vSXn_ZU6OZ4Bi45uEgoXfn64TsLfxVz7wCK4B/s1600/SPRAY-BOTTLE.png',
        title: 'Product H',
      },
      {
        imageUrl:
          'http://2.bp.blogspot.com/-YXli7ZMOgVY/WBl_P5ervcI/AAAAAAAAA1g/vSXn_ZU6OZ4Bi45uEgoXfn64TsLfxVz7wCK4B/s1600/SPRAY-BOTTLE.png',
        title: 'Product I',
      },
    ],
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
    text: [
      'The aroma of eucalyptus is described as fresh, clean, and invigorating, with hints of mint and citrus. It is a well-known fragrance that is often associated with promoting wellness and clarity.',
      'When used in air freshener products, eucalyptus can create a refreshing and energizing atmosphere in the surrounding environment. The scent of eucalyptus is believed to have numerous benefits, including promoting respiratory health, relieving stress, and improving mental focus.',
    ],
    bgImageUrl: 'assets/lavender-card-background.jpeg',
    bgColor: '#601C87',
    fontColor: '#ffffff',
  };

  productOptions: ProductCardComponentModel[] = [
    {
      imageUrl:
        'http://2.bp.blogspot.com/-YXli7ZMOgVY/WBl_P5ervcI/AAAAAAAAA1g/vSXn_ZU6OZ4Bi45uEgoXfn64TsLfxVz7wCK4B/s1600/SPRAY-BOTTLE.png',
      title: 'Product B',
      actionButtonLabel: 'Learn More',
    },
    {
      imageUrl:
        'http://2.bp.blogspot.com/-YXli7ZMOgVY/WBl_P5ervcI/AAAAAAAAA1g/vSXn_ZU6OZ4Bi45uEgoXfn64TsLfxVz7wCK4B/s1600/SPRAY-BOTTLE.png',
      title: 'Product C',
      actionButtonLabel: 'Learn More',
    },
    {
      imageUrl:
        'http://2.bp.blogspot.com/-YXli7ZMOgVY/WBl_P5ervcI/AAAAAAAAA1g/vSXn_ZU6OZ4Bi45uEgoXfn64TsLfxVz7wCK4B/s1600/SPRAY-BOTTLE.png',
      title: 'Product D',
      actionButtonLabel: 'Learn More',
    },
    {
      imageUrl:
        'http://2.bp.blogspot.com/-YXli7ZMOgVY/WBl_P5ervcI/AAAAAAAAA1g/vSXn_ZU6OZ4Bi45uEgoXfn64TsLfxVz7wCK4B/s1600/SPRAY-BOTTLE.png',
      title: 'Product E',
      actionButtonLabel: 'Learn More',
    },
    {
      imageUrl:
        'http://2.bp.blogspot.com/-YXli7ZMOgVY/WBl_P5ervcI/AAAAAAAAA1g/vSXn_ZU6OZ4Bi45uEgoXfn64TsLfxVz7wCK4B/s1600/SPRAY-BOTTLE.png',
      title: 'Product F',
      actionButtonLabel: 'Learn More',
    },
    {
      imageUrl:
        'http://2.bp.blogspot.com/-YXli7ZMOgVY/WBl_P5ervcI/AAAAAAAAA1g/vSXn_ZU6OZ4Bi45uEgoXfn64TsLfxVz7wCK4B/s1600/SPRAY-BOTTLE.png',
      title: 'Product G',
      actionButtonLabel: 'Learn More',
    },
    {
      imageUrl:
        'http://2.bp.blogspot.com/-YXli7ZMOgVY/WBl_P5ervcI/AAAAAAAAA1g/vSXn_ZU6OZ4Bi45uEgoXfn64TsLfxVz7wCK4B/s1600/SPRAY-BOTTLE.png',
      title: 'Product H',
      actionButtonLabel: 'Learn More',
    },
    {
      imageUrl:
        'http://2.bp.blogspot.com/-YXli7ZMOgVY/WBl_P5ervcI/AAAAAAAAA1g/vSXn_ZU6OZ4Bi45uEgoXfn64TsLfxVz7wCK4B/s1600/SPRAY-BOTTLE.png',
      title: 'Product I',
      actionButtonLabel: 'Learn More',
    },
  ];

  sidebar: SidebarComponentModel = {
    title: 'Available Scents',
    activeOption: 0,
    options: [],
    bgColor: '',
  };

  ngOnInit(): void {}

  onSelect: SidebarClickHandler = (id) => {
    this.fragranceId = id;
    const scent = this.fragrances.find(
      (scent) => scent.fragranceId == this.fragranceId
    );
    this.productOptions = (scent?.products?.data || []).map((prod) => ({
      imageUrl: prod.attributes.productImage.data.attributes.url,
      title: prod.attributes.title,
      actionButtonLabel: 'Learn More',
      bgColor: scent?.color,
    }));

    this.scentProductCard = {
      title: scent?.name || '',
      text: [
        'The aroma of eucalyptus is described as fresh, clean, and invigorating, with hints of mint and citrus. It is a well-known fragrance that is often associated with promoting wellness and clarity.',
        'When used in air freshener products, eucalyptus can create a refreshing and energizing atmosphere in the surrounding environment. The scent of eucalyptus is believed to have numerous benefits, including promoting respiratory health, relieving stress, and improving mental focus.',
      ],
      bgImageUrl: scent?.image?.data?.attributes?.url || '',
      bgColor: scent?.color || '',
      fontColor: '#ffffff',
    };
    this.sidebar.bgColor = scent?.color || '';
  };
}
