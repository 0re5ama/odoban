import { Component, Input, ViewChild, ViewEncapsulation } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TabMenu } from 'primeng/tabmenu';
import { MenuItem } from 'primeng/api';
import { ImageSize } from '../image/image.model';
import { DomHandler } from 'primeng/dom';
import { TabCardComponentModel, TabItem } from './tab-card.component.model';

@Component({
  selector: 'owe-tab-card',
  templateUrl: './tab-card.component.html',
  styleUrl: './tab-card.component.scss',
  encapsulation: ViewEncapsulation.None,
})
export class TabCardComponent {
  @ViewChild(TabMenu) tabMenuRef!: TabMenu;

  items: MenuItem[] = [];
  activeItem: MenuItem | undefined;

  readonly ImageSize = ImageSize;

  _tabCardModel: TabCardComponentModel = {
    menuItems: [],
  };

  @Input() set tabCardModel(_tabCardModel: TabCardComponentModel) {
    this._tabCardModel = _tabCardModel;

    if (_tabCardModel.menuItems.length > 0) {
      this.setMenu();
    }
  }

  menuItemChanged(item: MenuItem) {
    this.activeItem = item;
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
