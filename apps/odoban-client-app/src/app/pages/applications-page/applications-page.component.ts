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
import * as ApplicationActions from '../../store/application/application.actions';
import * as ScentActions from '../../store/scent/scent.actions';
import { Application } from '../../model/application.model';
import { ApplicationState } from '../../store/application/application.state';
import { Observable } from 'rxjs';
import { Scent } from '../../model/scent.model';
import { ScentState } from '../../store/scent/scent.state';

@Component({
  selector: 'odoban-web-experience-applications-page',
  templateUrl: './applications-page.component.html',
  styleUrl: './applications-page.component.scss',
})
export class ApplicationsPageComponent {
  // @ts-ignore
  @Select(ScentState.scent) scentPage$: Observable<Scent>;
  // @ts-ignore
  @Select(ApplicationState.applications) applications$: Observable<
    Application[]
  >;
  scentPage = {} as Scent;
  applications = [] as Application[];
  applicationId: number = 0;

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
    this.store.dispatch(new ApplicationActions.FetchAll());
  }

  setData() {
    const id = this.route.snapshot.paramMap.get('id');
    this.applicationId = id ? +id : this.applications[0].applicationId;

    this.scentPage$.subscribe((scent: Scent) => {
      this.scentPage = scent;
      this.sidebar.title = scent.sideMenuLabel;
      this.store.dispatch(new ScentActions.FetchAll());
    });

    this.applications$.subscribe((applications: Application[]) => {
      this.applications = applications;
      this.sidebar.options = this.applications.map((scent) => ({
        id: scent.applicationId,
        title: scent.name,
        url: '',
      }));
      this.sidebar.activeOption = this.applicationId;
      this.sidebar.bgColor =
        this.applications.find(
          (scent) => scent.applicationId == this.applicationId
        )?.color || '#000';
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
    text: '<p>The aroma of eucalyptus is described as fresh, clean, and invigorating, with hints of mint and citrus. It is a well-known application that is often associated with promoting wellness and clarity.</p><p>When used in air freshener products, eucalyptus can create a refreshing and energizing atmosphere in the surrounding environment. The scent of eucalyptus is believed to have numerous benefits, including promoting respiratory health, relieving stress, and improving mental focus.</p>',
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

  ngOnInit(): void {}

  onSelect: SidebarClickHandler = (id) => {
    this.applicationId = id;
    const scent = this.applications.find(
      (scent) => scent.applicationId == this.applicationId
    );
    this.productOptions = (scent?.products?.data || []).map((prod) => ({
      imageUrl: prod.attributes.productImage.data.attributes.url,
      title: prod.attributes.title,
      actionButtonLabel: this.scentPage.productLinkButtonLabel,
      bgColor: scent?.color,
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
  };

  cardDataList = [
    {
      imageUrl: 'assets/helpfulTipsImage 1.png',
      title: 'Card 1',
      description: 'Deoes Odoban Disinfectant kill Coronovirus',
    },
    {
      imageUrl: 'assets/helpfulTipsImage 2.png',
      title: 'Card 2',
      description: 'Deoes Odoban Disinfectant kill Coronovirus',
    },
    {
      imageUrl: 'assets/helpfulTipsImage 4.png',
      title: 'Card 1',
      description: 'Deoes Odoban Disinfectant kill Coronovirus',
    },
    {
      imageUrl: 'assets/helpfulTipsImage 3.png',
      title: 'Card 2',
      description: 'Deoes Odoban Disinfectant kill Coronovirus',
    },
    // Add more data as needed
  ];
}
