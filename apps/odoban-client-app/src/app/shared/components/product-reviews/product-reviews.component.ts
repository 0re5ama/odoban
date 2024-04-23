import { Component, Input, OnInit, ViewEncapsulation } from '@angular/core';
import { ProductReviewModel } from '../../models/product-review-model';
import { ProductService } from '../../../services/product.service';
import { Product } from '../../../model/product.model';

@Component({
  selector: 'odoban-web-experience-product-reviews',
  templateUrl: './product-reviews.component.html',
  styleUrls: ['./product-reviews.component.scss'],
  encapsulation: ViewEncapsulation.None,
})
export class ProductReviewsComponent implements OnInit {
  @Input() productId?: number;
  @Input() productImageURL!: string;
  reviews: ProductReviewModel[] = [];
  displayedReviews: ProductReviewModel[] = [];
  averageRating = 0;
  hasReviews = false;
  private readonly reviewPageSize: number = 2;
  private reviewPageIndex = 0;

  @Input() reviewTitle = 'Reviews';
  @Input() addReviewButtonLabel = '';

  constructor(private productService: ProductService) {}

  ngOnInit(): void {
    this.loadReviews();
  }

  loadReviews(): void {
    if (this.productId) {
      const productReviews =
        this.productService.getProductReviewById(this.productId) || [];
      this.reviews = productReviews;
      this.hasReviews = productReviews.length > 0;
      this.displayedReviews = productReviews.slice(0, this.reviewPageSize);
      if (this.hasReviews) {
        this.calculateAverageRating();
      }
    }
  }

  calculateAverageRating(): void {
    const sum = this.reviews.reduce((acc, review) => acc + review.rating, 0);
    this.averageRating = Math.ceil(sum / this.reviews.length);
  }

  viewMoreReviews(): void {
    this.reviewPageIndex += this.reviewPageSize;
    const moreReviews = this.reviews.slice(
      this.reviewPageIndex,
      this.reviewPageIndex + this.reviewPageSize
    );
    this.displayedReviews = [...this.displayedReviews, ...moreReviews];
  }

  canViewMore(): boolean {
    return this.reviewPageIndex + this.reviewPageSize < this.reviews.length;
  }
  visible = false;
  writeReview(): void {
    //logic to write more reviews
    this.visible = true;
  }
}
