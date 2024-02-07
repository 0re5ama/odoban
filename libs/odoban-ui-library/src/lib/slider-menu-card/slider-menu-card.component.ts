import { Component, OnInit, ViewEncapsulation } from '@angular/core';
import { MenuItem } from 'primeng/api';
import {
  SliderMenuCardComponentModel,
  SliderMenuItem,
} from './slider-menu-card.component.model';

@Component({
  selector: 'owe-slider-menu-card',
  templateUrl: './slider-menu-card.component.html',
  styleUrls: ['./slider-menu-card.component.scss'],
  // TODO Find a solution to add back encapsulation.
  encapsulation: ViewEncapsulation.None,
})
export class SliderMenuCardComponent implements OnInit {
  items: MenuItem[] = [];
  activeItem: MenuItem | undefined;

  sliderMenuCard: SliderMenuCardComponentModel =
    {} as SliderMenuCardComponentModel;

  ngOnInit() {
    this.sliderMenuCard = {
      menuItems: [
        {
          id: '',
          label: 'Eucalyptus',
          description: [
            'The aroma of eucalyptus is described as fresh, clean, and invigorating, with hints of mint and citrus. It is a well-known fragrance that is often associated with promoting wellness and clarity.',
            'When used in air freshener products, eucalyptus can create a refreshing and energizing atmosphere in the surrounding environment. The scent of eucalyptus is believed to have numerous benefits, including promoting respiratory health, relieving stress, and improving mental focus.',
          ],
          bannerPicture:
            'http://2.bp.blogspot.com/-YXli7ZMOgVY/WBl_P5ervcI/AAAAAAAAA1g/vSXn_ZU6OZ4Bi45uEgoXfn64TsLfxVz7wCK4B/s1600/SPRAY-BOTTLE.png',
          categories: [
            {
              id: '',
              imageUrl: 'https://picsum.photos/200',
            },
            {
              id: '',
              imageUrl: 'https://picsum.photos/200',
            },
            {
              id: '',
              imageUrl: 'https://picsum.photos/200',
            },
          ],
        },
        {
          id: '',
          label: 'Fresh Linen',
          description: [
            'The aroma of eucalyptus is described as fresh, clean, and invigorating, with hints of mint and citrus. It is a well-known fragrance that is often associated with promoting wellness and clarity.',
            'When used in air freshener products, eucalyptus can create a refreshing and energizing atmosphere in the surrounding environment. The scent of eucalyptus is believed to have numerous benefits, including promoting respiratory health, relieving stress, and improving mental focus.',
          ],
          bannerPicture:
            'http://2.bp.blogspot.com/-YXli7ZMOgVY/WBl_P5ervcI/AAAAAAAAA1g/vSXn_ZU6OZ4Bi45uEgoXfn64TsLfxVz7wCK4B/s1600/SPRAY-BOTTLE.png',
          categories: [
            {
              id: '',
              imageUrl: 'https://picsum.photos/200',
            },
          ],
        },
        {
          id: '',
          label: 'Lavender',
          description: [
            'The aaroma of eucalyptus is described as fresh, clean, and invigorating, with hints of mint and citrus. It is a well-known fragrance that is often associated with promoting wellness and clarity.',
            'When used in air freshener products, eucalyptus can create a refreshing and energizing atmosphere in the surrounding environment. The scent of eucalyptus is believed to have numerous benefits, including promoting respiratory health, relieving stress, and improving mental focus.',
          ],
          bannerPicture:
            'http://2.bp.blogspot.com/-YXli7ZMOgVY/WBl_P5ervcI/AAAAAAAAA1g/vSXn_ZU6OZ4Bi45uEgoXfn64TsLfxVz7wCK4B/s1600/SPRAY-BOTTLE.png',
          categories: [
            {
              id: '',
              imageUrl: 'https://picsum.photos/200',
            },
          ],
        },
        {
          id: '',
          label: 'Citrus',
          description: [
            'The aroma of eucalyptus is described as fresh, clean, and invigorating, with hints of mint and citrus. It is a well-known fragrance that is often associated with promoting wellness and clarity.',
            'When used in air freshener products, eucalyptus can create a refreshing and energizing atmosphere in the surrounding environment. The scent of eucalyptus is believed to have numerous benefits, including promoting respiratory health, relieving stress, and improving mental focus.',
          ],
          bannerPicture:
            'http://2.bp.blogspot.com/-YXli7ZMOgVY/WBl_P5ervcI/AAAAAAAAA1g/vSXn_ZU6OZ4Bi45uEgoXfn64TsLfxVz7wCK4B/s1600/SPRAY-BOTTLE.png',
          categories: [
            {
              id: '',
              imageUrl: 'https://picsum.photos/200',
            },
          ],
        },
        {
          id: '',
          label: 'Cotton Breeze',
          description: [
            'The aroma of eucalyptus is described as fresh, clean, and invigorating, with hints of mint and citrus. It is a well-known fragrance that is often associated with promoting wellness and clarity.',
            'When used in air freshener products, eucalyptus can create a refreshing and energizing atmosphere in the surrounding environment. The scent of eucalyptus is believed to have numerous benefits, including promoting respiratory health, relieving stress, and improving mental focus.',
          ],
          bannerPicture:
            'http://2.bp.blogspot.com/-YXli7ZMOgVY/WBl_P5ervcI/AAAAAAAAA1g/vSXn_ZU6OZ4Bi45uEgoXfn64TsLfxVz7wCK4B/s1600/SPRAY-BOTTLE.png',
          categories: [
            {
              id: '',
              imageUrl: 'https://picsum.photos/200',
            },
          ],
        },
        {
          id: '',
          label: 'Wild Berries',
          description: [
            'The aroma of eucalyptus is described as fresh, clean, and invigorating, with hints of mint and citrus. It is a well-known fragrance that is often associated with promoting wellness and clarity.',
            'When used in air freshener products, eucalyptus can create a refreshing and energizing atmosphere in the surrounding environment. The scent of eucalyptus is believed to have numerous benefits, including promoting respiratory health, relieving stress, and improving mental focus.',
          ],
          bannerPicture:
            'http://2.bp.blogspot.com/-YXli7ZMOgVY/WBl_P5ervcI/AAAAAAAAA1g/vSXn_ZU6OZ4Bi45uEgoXfn64TsLfxVz7wCK4B/s1600/SPRAY-BOTTLE.png',
          categories: [
            {
              id: '',
              imageUrl: 'https://picsum.photos/200',
            },
          ],
        },
        {
          id: '',
          label: 'Orange',
          description: [
            'The aroma of eucalyptus is described as fresh, clean, and invigorating, with hints of mint and citrus. It is a well-known fragrance that is often associated with promoting wellness and clarity.',
            'When used in air freshener products, eucalyptus can create a refreshing and energizing atmosphere in the surrounding environment. The scent of eucalyptus is believed to have numerous benefits, including promoting respiratory health, relieving stress, and improving mental focus.',
          ],
          bannerPicture:
            'http://2.bp.blogspot.com/-YXli7ZMOgVY/WBl_P5ervcI/AAAAAAAAA1g/vSXn_ZU6OZ4Bi45uEgoXfn64TsLfxVz7wCK4B/s1600/SPRAY-BOTTLE.png',
          categories: [
            {
              id: '',
              imageUrl: 'https://picsum.photos/200',
            },
          ],
        },
        {
          id: '',
          label: 'Mango',
          description: [
            'The aroma of eucalyptus is described as fresh, clean, and invigorating, with hints of mint and citrus. It is a well-known fragrance that is often associated with promoting wellness and clarity.',
            'When used in air freshener products, eucalyptus can create a refreshing and energizing atmosphere in the surrounding environment. The scent of eucalyptus is believed to have numerous benefits, including promoting respiratory health, relieving stress, and improving mental focus.',
          ],
          bannerPicture:
            'http://2.bp.blogspot.com/-YXli7ZMOgVY/WBl_P5ervcI/AAAAAAAAA1g/vSXn_ZU6OZ4Bi45uEgoXfn64TsLfxVz7wCK4B/s1600/SPRAY-BOTTLE.png',
          categories: [
            {
              id: '',
              imageUrl: 'https://picsum.photos/200',
            },
          ],
        },
        {
          id: '',
          label: 'Vanilla',
          description: [
            'The aroma of eucalyptus is described as fresh, clean, and invigorating, with hints of mint and citrus. It is a well-known fragrance that is often associated with promoting wellness and clarity.',
            'When used in air freshener products, eucalyptus can create a refreshing and energizing atmosphere in the surrounding environment. The scent of eucalyptus is believed to have numerous benefits, including promoting respiratory health, relieving stress, and improving mental focus.',
          ],
          bannerPicture:
            'http://2.bp.blogspot.com/-YXli7ZMOgVY/WBl_P5ervcI/AAAAAAAAA1g/vSXn_ZU6OZ4Bi45uEgoXfn64TsLfxVz7wCK4B/s1600/SPRAY-BOTTLE.png',
          categories: [
            {
              id: '',
              imageUrl: 'https://picsum.photos/200',
            },
          ],
        },
        {
          id: '',
          label: 'Cedar Wood',
          description: [
            'The aroma of eucalyptus is described as fresh, clean, and invigorating, with hints of mint and citrus. It is a well-known fragrance that is often associated with promoting wellness and clarity.',
            'When used in air freshener products, eucalyptus can create a refreshing and energizing atmosphere in the surrounding environment. The scent of eucalyptus is believed to have numerous benefits, including promoting respiratory health, relieving stress, and improving mental focus.',
          ],
          bannerPicture:
            'http://2.bp.blogspot.com/-YXli7ZMOgVY/WBl_P5ervcI/AAAAAAAAA1g/vSXn_ZU6OZ4Bi45uEgoXfn64TsLfxVz7wCK4B/s1600/SPRAY-BOTTLE.png',
          categories: [
            {
              id: '',
              imageUrl: 'https://picsum.photos/200',
            },
          ],
        },
        {
          id: '',
          label: 'Volcano',
          description: [
            'The aroma of eucalyptus is described as fresh, clean, and invigorating, with hints of mint and citrus. It is a well-known fragrance that is often associated with promoting wellness and clarity.',
            'When used in air freshener products, eucalyptus can create a refreshing and energizing atmosphere in the surrounding environment. The scent of eucalyptus is believed to have numerous benefits, including promoting respiratory health, relieving stress, and improving mental focus.',
          ],
          bannerPicture:
            'http://2.bp.blogspot.com/-YXli7ZMOgVY/WBl_P5ervcI/AAAAAAAAA1g/vSXn_ZU6OZ4Bi45uEgoXfn64TsLfxVz7wCK4B/s1600/SPRAY-BOTTLE.png',
          categories: [
            {
              id: '',
              imageUrl: 'https://picsum.photos/200',
            },
          ],
        },
      ],
      productListTitle: 'Available Products',
    };

    this.sliderMenuCard.menuItems.forEach((menuItem) => {
      this.items.push({ label: menuItem.label });
    });

    this.activeItem = this.items[0];
  }

  menuItemChanged(item: MenuItem) {
    this.activeItem = item;
  }

  get activeSlideMenuItem(): SliderMenuItem {
    const item = this.sliderMenuCard.menuItems.find(
      (menuItem) => menuItem.label === this.activeItem?.label
    );
    return item ?? ({} as SliderMenuItem);
  }
}
