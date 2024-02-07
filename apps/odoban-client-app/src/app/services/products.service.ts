import { Injectable } from '@angular/core';
import { ProductModel } from '../shared/models/product.model';

@Injectable({
  providedIn: 'root'
})
export class ProductService {
  private products: ProductModel[] = [
    {
      id: 'product-1',
      title: '360° Continuous Spray',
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
        {
          label: 'lavender',
          image: 'assets/products/product-1--lavender.png',
          color: '#9035AB',
          background: 'assets/products/lavender-background.png',
        },
        {
          label: 'citrus',
          image: 'assets/products/product-1--citrus.png',
          color: '#EB6700',
          background: 'assets/products/citrus-background.png',
        },
        {
          label: 'cotton-breeze',
          image: 'assets/products/product-1--cotton-breeze.png',
          color: '#006EB1',
          background: 'assets/products/cotton-breeze-background.png',
        },
      ],
    },

  ];

  getProductById(id: string): ProductModel | undefined {
    return this.products.find(product => product.id === id);
  }
}
