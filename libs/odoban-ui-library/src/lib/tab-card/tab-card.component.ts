import {
  Component,
  Input,
  OnChanges,
  SimpleChanges,
  ViewChild,
  ViewEncapsulation,
} from '@angular/core';
import { TabMenu } from 'primeng/tabmenu';
import { MenuItem } from 'primeng/api';
import { ImageSize } from '../image/image.model';
import { DomHandler } from 'primeng/dom';
import { TabCardComponentModel, TabItem } from './tab-card.component.model';
import {
  Post,
  PostCategory,
} from '../helpful-tips-and-tricks/helpful-tips-and-tricks.component.model';

@Component({
  selector: 'owe-tab-card',
  templateUrl: './tab-card.component.html',
  styleUrl: './tab-card.component.scss',
  encapsulation: ViewEncapsulation.None,
})
export class TabCardComponent implements OnChanges {
  @ViewChild(TabMenu) tabMenuRef = {} as TabMenu;

  items: MenuItem[] = [];
  activeItem: MenuItem | undefined;

  activeIndex = 0;
  cards = [] as Post[];

  readonly ImageSize = ImageSize;

  @Input() postCategories = [] as PostCategory[];

  _tabCardModel: TabCardComponentModel = {
    menuItems: [],
  };

  @Input() set tabCardModel(_tabCardModel: TabCardComponentModel) {
    this._tabCardModel = _tabCardModel;

    if (_tabCardModel.menuItems.length > 0) {
      this.setMenu();
    }
  }

  ngOnChanges() {
    if (!(this.postCategories?.length > 0)) return;
    this.cards = this.postCategories[this.activeIndex].posts.data.map(
      (x) => x.attributes
    );
  }

  menuItemChanged(item: MenuItem) {
    this.activeItem = item;
    this.activeIndex = this.items.findIndex((x) => x.label == item.label);
    this.cards = this.postCategories[this.activeIndex].posts.data.map(
      (x) => x.attributes
    );
  }

  get activeSlideMenuItem(): TabItem {
    const item = this._tabCardModel.menuItems.find(
      (menuItem) => menuItem.label === this.activeItem?.label
    );
    return item ?? ({} as TabItem);
  }

  setMenu() {
    this.items = [];
    this._tabCardModel.menuItems.forEach((menuItem) => {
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
        const content = this.tabMenuRef?.content?.nativeElement;
        const { scrollLeft, scrollWidth } = content;
        const width = DomHandler.getWidth(content);

        this.tabMenuRef.backwardIsDisabled = scrollLeft === 0;
        this.tabMenuRef.forwardIsDisabled =
          Math.ceil(scrollLeft) === scrollWidth - width;
      };
    }, 500);
  }
}
