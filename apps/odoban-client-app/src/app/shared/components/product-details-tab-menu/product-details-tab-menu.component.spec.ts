import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ProductDetailsTabMenuComponent } from './product-details-tab-menu.component';

describe('ProductDetailsTabMenuComponent', () => {
  let component: ProductDetailsTabMenuComponent;
  let fixture: ComponentFixture<ProductDetailsTabMenuComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ProductDetailsTabMenuComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(ProductDetailsTabMenuComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
