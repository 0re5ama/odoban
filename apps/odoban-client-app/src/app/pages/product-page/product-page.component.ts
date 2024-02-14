
import { Component, OnInit } from '@angular/core';
import { ProductModel } from '../../shared/models/product.model';
import { ProductService} from '../../services/products.service';
import { ActivatedRoute, Router } from '@angular/router';
import { combineLatest } from 'rxjs';
import { CarouselComponentModel, CarouselOption } from '@odoban-web-experience/odoban-ui-library';

@Component({
  selector: 'odoban-web-experience-product-page',
  templateUrl: './product-page.component.html',
  styleUrls: ['./product-page.component.scss'],
})

export class ProductPageComponent implements OnInit{
  product!: ProductModel | undefined;
  selectedScent: { label: string, image: string, color: string, background: string } | undefined;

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

  constructor(
    private productService: ProductService,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit(): void {
    combineLatest([
      this.route.params,
      this.route.queryParams
    ]).subscribe(([params, queryParams]) => {
      const productId = params['id'];
      const scentLabel = queryParams['scent'];
      this.loadProduct(productId, scentLabel);
    });
  }

  loadProduct(productId: string, scentLabel?: string): void {
    this.product = this.productService.getProductById(productId);
    if (this.product) {
      this.selectedScent = this.product.scents.find(scent => scent.label === scentLabel)
        || this.product.scents[0];
    }
  }

  selectScent(scent: { label: string, image: string, color: string, background: string }): void {
    this.selectedScent = scent;
    this.router.navigate([], {
      relativeTo: this.route,
      queryParams: { scent: scent.label },
      queryParamsHandling: 'merge',
    });
  }
}
