import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { FetchFragrancesResponseModel } from '../model/fragrance.model';
import { APIConstants } from '../constants/api.const';
import { ProductModel } from '../shared/models/product.model';
import { ScentModel } from '../shared/models/scent.model';

@Injectable({
  providedIn: 'root',
})
export class ScentService {
  constructor(private http: HttpClient) {}

  private scents: ScentModel[] = [
    {
      id: 1,
      label: 'eucalyptus',
      image: 'assets/products/product-1--eucalyptus.png',
      color: '#368D42',
      background: 'assets/products/eucalyptus-background.png',
      bgImageUrl: 'assets/eucalyptus-card-background.jpeg',
    },
    {
      id: 2,
      label: 'fresh-linen',
      image: 'assets/products/product-1--fresh-linen.png',
      color: '#006EB1',
      background: 'assets/products/fresh-linen-background.png',
      bgImageUrl: 'assets/fresh-linen-card-background.jpeg',
    },
    {
      id: 3,
      label: 'lavender',
      image: 'assets/products/product-1--lavender.png',
      color: '#9035AB',
      background: 'assets/products/lavender-background.png',
      bgImageUrl: 'assets/lavender-card-background.jpeg',
    },
    {
      id: 4,
      label: 'citrus',
      image: 'assets/products/product-1--citrus.png',
      color: '#EB6700',
      background: 'assets/products/citrus-background.png',
      bgImageUrl: 'assets/citrus-card-background.jpeg',
    },
    {
      id: 5,
      label: 'cotton-breeze',
      image: 'assets/products/product-1--cotton-breeze.png',
      color: '#007A9E',
      background: 'assets/products/cotton-breeze-background.png',
      bgImageUrl: 'assets/cotton-breeze-card-background.jpeg',
    },
    {
      id: 6,
      label: 'lemon',
      image: 'assets/products/product-1--lemon.png',
      color: '#008987',
      background: 'assets/products/lemon-background.png',
      bgImageUrl: 'assets/lemon-card-background.jpeg',
    },
    {
      id: 7,
      label: 'night-ice',
      image: 'assets/products/product-1--night-ice.png',
      color: '#000655',
      background: 'assets/products/night-ice-background.png',
      bgImageUrl: 'assets/night-ice-card-background.jpeg',
    },
    {
      id: 8,
      label: 'tropical',
      image: 'assets/products/product-2--tropical.png',
      color: '#D7006E',
      background: 'assets/products/tropical-background.png',
      bgImageUrl: 'assets/tropical-card-background.jpeg',
    },
    {
      id: 9,
      label: 'fresh-air',
      image: 'assets/products/product-2--fresh-air.png',
      color: '#093C71',
      background: 'assets/products/fresh-air-background.png',
      bgImageUrl: 'assets/fresh-air-card-background.jpeg',
    },
    // { id: 9, label: 'Orange', image: '', color: '', background: '' },
  ];

  private products: ProductModel[] = [
    {
      id: 'product-1',
      title: '360° Continuous Spray',
      image: 'assets/scent-11.png',
      rating: 4,
      descriptionText: [
        'OdoBan® Ready-to-Use Continuous Spray is our original multi-purpose formula. OdoBan® disinfects, sanitizes, freshens, and eliminates odors. Beloved by fans everywhere, this convenient and versatile spray is ready to tackle your biggest messes and odors! Leaves no residue. Features 360° Pure Air Continuous Spray technology to spray at any angle- even upside down! Made in USA.',
        'Use OdoBan® as:',
      ],
      descriptionBullets: [
        'Disinfectant§ and sanitizer§',
        'Kills§ the Human Coronavirus (Search for Odo-Ban on EPA’s List N for use against SARS-CoV-2 (COVID-19))',
        'Kills 99.99% of germs† and viruses* in 60 seconds',
        'Air freshener',
        'Fabric refresher',
      ],
      scents: [
        'eucalyptus',
        'fresh-linen',
        'lavender',
        'citrus',
        'cotton-breeze',
        'lemon',
        'night-ice',
      ].map(
        (label) => this.scents.find((sc) => sc.label == label) as ScentModel
      ),
    },
    {
      id: 'product-2',
      title: 'OdoMagnet',
      rating: 4,
      image: 'assets/scent-22.png',
      descriptionText: [
        'OdoBan Gel Crystals freshen and eliminate odors in odor prone areas, such as bathrooms, closets, lockers, litter boxes and more. Continuously traps unwanted airborne odors in the odor absorbing gel. Simply twist off lid, remove the protective seal, reapply lid and place upright in the desired area to start eliminating odors. Absorbs odors in rooms up to 400 sq. ft. for approximately 60-days. For best results, place near airflows such as air conditioning vents. Use as directed on label.',
      ],
      descriptionBullets: [
        'Eliminates even the toughest odors in the air from smoke, pets, bathroom and odor causing bacteria',
        'Great for smoke, mildew, or musty odors',
        'Easy to use, simply twist off lid, remove the protective seal, reapply lid and place upright in the desired area',
        'Freshens your space with a light, long-lasting fragrance',
        'Lasts up to 60-days',
      ],
      scents: [
        'eucalyptus',
        'lavender',
        'tropical',
        'fresh-air',
        'night-ice',
      ].map(
        (label) => this.scents.find((sc) => sc.label == label) as ScentModel
      ),
    },
    {
      id: 'product-3',
      title: 'Ready-to-Use Spray',
      image: 'assets/scent-33.png',
      rating: 4,
      descriptionText: ['Very good.'],
      descriptionBullets: [
        // 'Eliminates even the toughest odors in the air from smoke, pets, bathroom and odor causing bacteria',
        // 'Great for smoke, mildew, or musty odors',
        // 'Easy to use, simply twist off lid, remove the protective seal, reapply lid and place upright in the desired area',
        // 'Freshens your space with a light, long-lasting fragrance',
        // 'Lasts up to 60-days',
      ],
      scents: ['eucalyptus'].map(
        (label) => this.scents.find((sc) => sc.label === label) as ScentModel
      ),
    },
    {
      id: 'product-4',
      title: 'Spray 40oz Spray',
      image: 'assets/scent-33.png',
      rating: 4,
      descriptionText: ['Very good.'],
      descriptionBullets: [
        // 'Eliminates even the toughest odors in the air from smoke, pets, bathroom and odor causing bacteria',
        // 'Great for smoke, mildew, or musty odors',
        // 'Easy to use, simply twist off lid, remove the protective seal, reapply lid and place upright in the desired area',
        // 'Freshens your space with a light, long-lasting fragrance',
        // 'Lasts up to 60-days',
      ],
      scents: ['eucalyptus'].map(
        (label) => this.scents.find((sc) => sc.label === label) as ScentModel
      ),
    },
    {
      id: 'product-5',
      title: '360° Continuous Spray',
      image: 'assets/scent-11.png',
      rating: 4,
      descriptionText: [
        'OdoBan® Ready-to-Use Continuous Spray is our original multi-purpose formula. OdoBan® disinfects, sanitizes, freshens, and eliminates odors. Beloved by fans everywhere, this convenient and versatile spray is ready to tackle your biggest messes and odors! Leaves no residue. Features 360° Pure Air Continuous Spray technology to spray at any angle- even upside down! Made in USA.',
        'Use OdoBan® as:',
      ],
      descriptionBullets: [
        'Disinfectant§ and sanitizer§',
        'Kills§ the Human Coronavirus (Search for Odo-Ban on EPA’s List N for use against SARS-CoV-2 (COVID-19))',
        'Kills 99.99% of germs† and viruses* in 60 seconds',
        'Air freshener',
        'Fabric refresher',
      ],
      scents: [
        'eucalyptus',
        'fresh-linen',
        'lavender',
        'citrus',
        'cotton-breeze',
        'lemon',
        'night-ice',
      ].map(
        (label) => this.scents.find((sc) => sc.label == label) as ScentModel
      ),
    },
  ];

  getScents(): ScentModel[] {
    return this.scents;
  }

  getScentById(id: number): ScentModel {
    return {
      ...(this.scents.find((sc) => sc.id === id) as ScentModel),
      products: this.products.filter((prod) =>
        prod.scents.some((scent) => scent.id == id)
      ),
    };
  }
}
