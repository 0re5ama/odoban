import { Component, ViewEncapsulation } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AccordionComponentModel } from '../accordion/accordion.component.model';
import { FilterGroupModel } from './filter-sidebar.component.model';

@Component({
  selector: 'owe-filter-sidebar',
  templateUrl: './filter-sidebar.component.html',
  styleUrl: './filter-sidebar.component.scss',
  encapsulation: ViewEncapsulation.None,
})
export class FilterSidebarComponent {
  filterGroups: FilterGroupModel[] = [
    {
      id: 'label',
      title: 'Label',
      filters: [{ id: 1, title: 'Kills Human Corona Virus', selected: false }],
    },
    {
      id: 'cat',
      title: 'Product Category',
      filters: [
        {
          id: 1,
          title: 'Multi-Purpose Disinfectants',
          selected: false,
        },
        {
          id: 2,
          title: 'Eliminate Odor',
          selected: false,
        },
        {
          id: 3,
          title: 'Stain Remover',
          selected: false,
        },
        {
          id: 4,
          title: 'Cleaners & Degreasers',
          selected: false,
        },
        {
          id: 6,
          title: 'Specialty & Outdoor Products',
          selected: false,
        },
      ],
    },
    {
      id: 'scent',
      title: 'Scents',
      filters: [
        {
          id: 6,
          title: 'Fragrance Free',
          selected: false,
        },
        {
          id: 7,
          title: 'Eucalyptus',
          selected: false,
        },
        {
          id: 8,
          title: 'Fresh Linen',
          selected: false,
        },
        {
          id: 9,
          title: 'Lavender',
          selected: false,
        },
        {
          id: 10,
          title: 'Citrus',
          selected: false,
        },
        {
          id: 11,
          title: 'Cotton Breeze',
          selected: false,
        },
        {
          id: 12,
          title: 'Lemon',
          selected: false,
        },
        {
          id: 13,
          title: 'Night Ice',
          selected: false,
        },
        {
          id: 14,
          title: 'Tropical',
          selected: false,
        },
        {
          id: 15,
          title: 'Fresh Air',
          selected: false,
        },
      ],
    },
    {
      id: 'application',
      title: 'Application',
      filters: [
        {
          id: 6,
          title: 'Pet',
          selected: false,
        },
        {
          id: 7,
          title: 'Bathroom',
          selected: false,
        },
        {
          id: 8,
          title: 'Carpet',
          selected: false,
        },
        {
          id: 9,
          title: 'Upholstery',
          selected: false,
        },
        {
          id: 10,
          title: 'Fabric Refresher',
          selected: false,
        },
        {
          id: 11,
          title: 'Fire & Food',
          selected: false,
        },
        {
          id: 12,
          title: 'Hard Floor',
          selected: false,
        },
        {
          id: 13,
          title: 'Tile & Grout',
          selected: false,
        },
        {
          id: 14,
          title: 'In-Bowl Spray',
          selected: false,
        },
        {
          id: 15,
          title: 'Laundry',
          selected: false,
        },
        {
          id: 16,
          title: 'Mold & Mildew',
          selected: false,
        },
        {
          id: 17,
          title: 'Odor Eliminator',
          selected: false,
        },
        {
          id: 18,
          title: 'Urine Odor',
          selected: false,
        },
        {
          id: 19,
          title: 'Moisture Absorber',
          selected: false,
        },
        {
          id: 20,
          title: 'Soap Scum',
          selected: false,
        },
        {
          id: 21,
          title: 'Waste Management',
          selected: false,
        },
      ],
    },
    {
      id: 'type',
      title: 'Type',
      filters: [
        {
          id: 6,
          title: 'Trigger Spray',
          selected: false,
        },
        {
          id: 7,
          title: '360° Aerosol Spray',
          selected: false,
        },
        {
          id: 8,
          title: 'Refills',
          selected: false,
        },
        {
          id: 9,
          title: 'Foggers',
          selected: false,
        },
        {
          id: 10,
          title: 'Reasy-to-Use Formulas',
          selected: false,
        },
        {
          id: 11,
          title: 'Concentrate Formulas',
          selected: false,
        },
        {
          id: 12,
          title: 'Wipes',
          selected: false,
        },
        {
          id: 13,
          title: 'Solid Absorbers',
          selected: false,
        },
        {
          id: 14,
          title: 'Gel Crystals',
          selected: false,
        },
        {
          id: 15,
          title: 'Powder',
          selected: false,
        },
        {
          id: 16,
          title: 'Rock',
          selected: false,
        },
      ],
    },
    {
      id: 'benefit',
      title: 'Product Benifit',
      filters: [
        {
          id: 6,
          title: 'Kills Germs & Viruses',
          selected: false,
        },
        {
          id: 7,
          title: 'Continous Odor Eliminator',
          selected: false,
        },
        {
          id: 8,
          title: 'Natural Active Ingredients',
          selected: false,
        },
        {
          id: 9,
          title: 'Pocket Size',
          selected: false,
        },
        {
          id: 10,
          title: 'Safer Choice® Certified',
          selected: false,
        },
        {
          id: 11,
          title: 'WoolSafe® Certified',
          selected: false,
        },
        {
          id: 12,
          title: 'Rock',
          selected: false,
        },
      ],
    },
  ];

  activeGroups = this.filterGroups.map((_, i) => i);

  dropdownVisible = false;
  toggleShowDropdown() {
    this.dropdownVisible = !this.dropdownVisible;
  }
}
