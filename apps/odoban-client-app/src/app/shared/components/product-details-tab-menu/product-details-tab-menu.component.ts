import { Component } from '@angular/core';
import { MenuItem } from 'primeng/api';
import { ProductDetailsTabMenuModel } from './product-details-tab-menu-model';

@Component({
  selector: 'odoban-web-experience-product-details-tab-menu',
  templateUrl: './product-details-tab-menu.component.html',
  styleUrls: ['./product-details-tab-menu.component.scss'],
})
export class ProductDetailsTabMenuComponent {
  menuItems: MenuItem[];
  activeContent: string;

  productDetails: ProductDetailsTabMenuModel = {
    details: {
      paragraphs: [
        'OdoBan® disinfects§, sanitizes§ and deodorizes most precleaned hard, nonporous household surfaces. Eliminates unpleasant odors on washable surfaces such as upholstery, carpets, bedding, showers, walls and floors while leaving a fresh scent. This industrial liquid odor eliminator leaves no residue and has a variety of uses.'
      ],
      bullets: [
        'OdoBan® and OdoBan® Ready-to-Use are EPA registered disinfectants. Their EPA Registrations numbers are 66243-2 and 66243-1 respectively.',
        'OdoBan® is a Hospital Disinfectant that is effective against a wide variety of Gram positive and Gram negative bacteria. It is also an excellent deodorant and leaves a clean fresh odor.',
        'Tested according to AOAC efficacy standards for hospital disinfectants.',
        'Tested according to AOAC efficacy standards for non-food contact surface sanitizers on hard nonporous surfaces.',
        'OdoBan® can help reduce cross-contamination when used as a sanitizer on non-food contact surfaces in restaurants, kitchens, canteens and food processing facilities.',
      ],
    },
    faqs: [
      {
        header: 'How do you mix OdoBan to make the Air Freshener dilution like in the Ready-to-Use spray bottle?',
        content: 'The ratio to make the OdoBan air freshener dilution is 5:1 or 22 oz. / gallon. Let’s say you want to make a 1 quart bottle. First, add 5-1/2 oz. of OdoBan concentrate. Then, fill the bottle with 26-1/2 oz. of water. This will make a quart bottle or 32 oz. Below is a mixing chart for other bottle sizes at the air freshener dilution ratio.'
      },
      {
        header: 'I’m not sure what dilution ratio to use when the instructions are given in a range?',
        content: 'The ratio to make the OdoBan air freshener dilution is 5:1 or 22 oz. / gallon. Let’s say you want to make a 1 quart bottle. First, add 5-1/2 oz. of OdoBan concentrate. Then, fill the bottle with 26-1/2 oz. of water. This will make a quart bottle or 32 oz. Below is a mixing chart for other bottle sizes at the air freshener dilution ratio.'
      },
      {
        header: 'How do you mix OdoBan to make the Air Freshener dilution like in the Ready-to-Use spray bottle?',
        content: 'The ratio to make the OdoBan air freshener dilution is 5:1 or 22 oz. / gallon. Let’s say you want to make a 1 quart bottle. First, add 5-1/2 oz. of OdoBan concentrate. Then, fill the bottle with 26-1/2 oz. of water. This will make a quart bottle or 32 oz. Below is a mixing chart for other bottle sizes at the air freshener dilution ratio.'
      },
      {
        header: 'How do you mix OdoBan to make the Air Freshener dilution like in the Ready-to-Use spray bottle?',
        content: 'The ratio to make the OdoBan air freshener dilution is 5:1 or 22 oz. / gallon. Let’s say you want to make a 1 quart bottle. First, add 5-1/2 oz. of OdoBan concentrate. Then, fill the bottle with 26-1/2 oz. of water. This will make a quart bottle or 32 oz. Below is a mixing chart for other bottle sizes at the air freshener dilution ratio.'
      },
      {
        header: 'How do you mix OdoBan to make the Air Freshener dilution like in the Ready-to-Use spray bottle?',
        content: 'The ratio to make the OdoBan air freshener dilution is 5:1 or 22 oz. / gallon. Let’s say you want to make a 1 quart bottle. First, add 5-1/2 oz. of OdoBan concentrate. Then, fill the bottle with 26-1/2 oz. of water. This will make a quart bottle or 32 oz. Below is a mixing chart for other bottle sizes at the air freshener dilution ratio.'
      },
      {
        header: 'How do you mix OdoBan to make the Air Freshener dilution like in the Ready-to-Use spray bottle?',
        content: 'The ratio to make the OdoBan air freshener dilution is 5:1 or 22 oz. / gallon. Let’s say you want to make a 1 quart bottle. First, add 5-1/2 oz. of OdoBan concentrate. Then, fill the bottle with 26-1/2 oz. of water. This will make a quart bottle or 32 oz. Below is a mixing chart for other bottle sizes at the air freshener dilution ratio.'
      }
    ],
    directions: 'This is the directions section.',
    ingredients: 'This is the ingredients section.',
  };

  constructor() {
    this.menuItems = [
      { label: 'More Details', command: (event) => {
        this.updateContent('More Details'); }},
      { label: 'Directions', command: (event) => {
        this.updateContent('Directions'); }},
      { label: 'FAQs', command: (event) => {
        this.updateContent('FAQs'); }},
      { label: 'SDS & Ingredients', command: (event) => {
        this.updateContent('SDS & Ingredients'); }}
    ];

    this.activeContent = 'More Details';
  }

  updateContent(content: string) {
    this.activeContent = content;
  }
}
