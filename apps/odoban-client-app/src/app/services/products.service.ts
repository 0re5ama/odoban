import { Injectable } from '@angular/core';
import { ProductModel } from '../shared/models/product.model';
import { ProductReviewModel } from '../shared/models/product-review-model';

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
          label: 'eucalyptus',
          image: 'assets/products/product-1--eucalyptus.png',
          color: '#368D42',
          background: 'assets/products/eucalyptus-background.png',
        },
        {
          label: 'fresh-linen',
          image: 'assets/products/product-1--fresh-linen.png',
          color: '#006EB1',
          background: 'assets/products/fresh-linen-background.png',
        },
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
          color: '#007A9E',
          background: 'assets/products/cotton-breeze-background.png',
        },
        {
          label: 'lemon',
          image: 'assets/products/product-1--lemon.png',
          color: '#008987',
          background: 'assets/products/lemon-background.png',
        },
        {
          label: 'night-ice',
          image: 'assets/products/product-1--night-ice.png',
          color: '#000655',
          background: 'assets/products/night-ice-background.png',
        },
      ],
    },
    {
      id: 'product-2',
      title: 'OdoMagnet',
      rating: 4,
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
        {
          label: 'lavender',
          image: 'assets/products/product-2--lavender.png',
          color: '#9035AB',
          background: 'assets/products/lavender-background.png',
        },
        {
          label: 'tropical',
          image: 'assets/products/product-2--tropical.png',
          color: '#D7006E',
          background: 'assets/products/tropical-background.png',
        },
        {
          label: 'fresh-air',
          image: 'assets/products/product-2--fresh-air.png',
          color: '#093C71',
          background: 'assets/products/fresh-air-background.png',
        },
        {
          label: 'night-ice',
          image: 'assets/products/product-2--night-ice.png',
          color: '#000655',
          background: 'assets/products/night-ice-background.png',
        },
      ],
    },
    {
      id: 'product-3',
      title: 'Ready-to-Use Spray',
      rating: 4,
      descriptionText: [
        'Very good.',
      ],
      descriptionBullets: [
        // 'Eliminates even the toughest odors in the air from smoke, pets, bathroom and odor causing bacteria',
        // 'Great for smoke, mildew, or musty odors',
        // 'Easy to use, simply twist off lid, remove the protective seal, reapply lid and place upright in the desired area',
        // 'Freshens your space with a light, long-lasting fragrance',
        // 'Lasts up to 60-days',
      ],
      scents: [
        {
          label: 'eucalyptus',
          image: 'assets/products/product-3--eucalyptus.png',
          color: '#368D42',
          background: 'assets/products/eucalyptus-background.png',
        },
      ],
    },
  ];

  private reviews: ProductReviewModel[] = [
    {
      productId: 'product-1',
      reviewer: 'Dawn',
      rating: 4,
      comment: 'I discovered OdoBan Eucalyptus Disinfectant Spray as a odor/fabric refresher for household fabrics and upholstery that can’t be machine washed or not washed often. A replacement for more toxic and stronger smelling products. Then for pets (dogs/cat) disinfectant/odor cleaning. Now, safe cleaner on my new wood flooring. My first choice for weekly/bi-weekly cleaning, refreshing fabrics, and leaving a household fresh scent. A must have especially with microorganisms lately. I believe our immune systems need to be exposed (to a certain extent) to be healthy overall. But, when something causes infections or illness in your home it needs to be controlled/prevented –this is my first choice. As with most things, moderate use is best.',
      scent: 'eucalyptus',
    },
    {
      productId: 'product-1',
      reviewer: 'Bonnie',
      rating: 4,
      comment: 'It’s perfect for what I needed it for. It takes the odors out of the air and disinfects the floors and it makes the furniture fresh! It works great! I just wish I could find it in more places.',
      scent: 'lavender',
    },
    {
      productId: 'product-1',
      reviewer: 'John',
      rating: 2,
      comment: 'It’s perfect for what I needed it for. It takes the odors out of the air and disinfects the floors and it makes the furniture fresh! It works great! I just wish I could find it in more places.',
      scent: 'lavender',
    },
  ];

  getProductById(id: string): ProductModel | undefined {
    return this.products.find(product => product.id === id);
  }

  getProductReviewById (id: string): ProductReviewModel[] | undefined {
    return this.reviews.filter(review => review.productId === id)
  }
}
