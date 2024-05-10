import { Component, Input, ViewChild, ViewEncapsulation } from '@angular/core';
import { MenuItem } from 'primeng/api';
import {
  SliderFooter,
  SliderMenuCardComponentModel,
  SliderMenuItem,
} from './slider-menu-card.component.model';
import { TabMenu } from 'primeng/tabmenu';
import { DomHandler } from 'primeng/dom';
import { ImageSize } from '../image/image.model';

@Component({
  selector: 'owe-slider-menu-card',
  templateUrl: './slider-menu-card.component.html',
  styleUrls: ['./slider-menu-card.component.scss'],
  encapsulation: ViewEncapsulation.None,
})
export class SliderMenuCardComponent {
  @ViewChild(TabMenu) tabMenuRef!: TabMenu;

  items: MenuItem[] = [];
  activeItem: MenuItem | undefined;

  readonly ImageSize = ImageSize;

  _sliderMenuCardModel: SliderMenuCardComponentModel = {
    menuItems: [],
  };

  readonly SliderFooter = SliderFooter;
  @Input() sliderFooter?: SliderFooter;

  @Input() gotoLink = (id: number): void => {};

  navigate = (id: number) => () => {};

  ngOnChanges() {
    this.navigate = (id: number) => {
      return () => {
        this.gotoLink(id);
      };
    };
  }

  @Input() set sliderMenuCardModel(
    _sliderMenuCardModel: SliderMenuCardComponentModel
  ) {
    this._sliderMenuCardModel = _sliderMenuCardModel;

    if (_sliderMenuCardModel.menuItems.length > 0) {
      this.setMenu();
    }
  }

  menuItemChanged(item: MenuItem) {
    this.activeItem = item;
  }

  get activeSlideMenuItem(): SliderMenuItem {
    const item = this._sliderMenuCardModel.menuItems.find(
      (menuItem) => menuItem.label === this.activeItem?.label
    );
    return item ?? ({} as SliderMenuItem);
  }

  setMenu() {
    this.items = [];
    this._sliderMenuCardModel.menuItems.forEach((menuItem) => {
      this.items.push({ label: menuItem.label });
    });

    if (!this.activeItem) {
      this.activeItem = this.items[0];
    }

    /**
     * TODO This is a hack that fixes Next Arrow Button not hiding when the scrolling reaches
     * the end of menu. This will need to be updated/removed later when PrimeNG introduces a fix.
     */
    setTimeout(() => {
      this.tabMenuRef.updateButtonState = () => {
        const content = this.tabMenuRef.content?.nativeElement;
        const { scrollLeft, scrollWidth } = content;
        const width = DomHandler.getWidth(content);

        this.tabMenuRef.backwardIsDisabled = scrollLeft === 0;
        this.tabMenuRef.forwardIsDisabled =
          Math.ceil(scrollLeft) === scrollWidth - width;
      };
    }, 500);
  }
}
