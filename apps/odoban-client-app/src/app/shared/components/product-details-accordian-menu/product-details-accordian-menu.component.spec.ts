import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ProductDetailsAccordianMenuComponent } from './product-details-accordian-menu.component';

describe('ProductDetailsAccordianMenuComponent', () => {
  let component: ProductDetailsAccordianMenuComponent;
  let fixture: ComponentFixture<ProductDetailsAccordianMenuComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ProductDetailsAccordianMenuComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(ProductDetailsAccordianMenuComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
