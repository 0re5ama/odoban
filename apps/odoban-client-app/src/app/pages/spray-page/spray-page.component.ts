import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  CarouselOption,
  CarouselComponentModel,
} from '@odoban-web-experience/odoban-ui-library';
import { InfoBannerModel } from '../../shared/components/info-banner/info-banner.model';

@Component({
  selector: 'odoban-web-experience-spray-page',
  templateUrl: './spray-page.component.html',
  styleUrl: './spray-page.component.scss',
})
export class SprayPageComponent {
  infoBannerContent: InfoBannerModel = {
    title: 'Easy to use Spray ',
    description: [
      'Our easy-to-use spray air freshener is a product that is designed to quickly and easily freshen up the air in a room or other enclosed space. Typically, it comes in a canister or spray bottle that can be activated with the press of a button or trigger, releasing a fine mist or spray of scented liquid into the air. ',
      'On an air freshener website, the description of an easy-to-use spray might highlight its convenience and simplicity of use. It might emphasize that the product is perfect for busy individuals who want to freshen up their home or workspace quickly and easily, without having to fuss with complicated or time-consuming products.',
    ],
    buttonText: 'Our Products',
    productImageUrl: 'assets/info-banner.png',
    bgColor: '#4CAF50',
    titleColor: '#368D42FF',
    descriptionColor: '#626262',
    mobileDescription: [
      'The OdoBan® brand of products is recognized worldwide as a leading solution for odor elimination and disinfecting.',
    ],
  };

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
}
