import { ComponentFixture, TestBed } from '@angular/core/testing';
import { SliderMenuCardComponent } from './slider-menu-card.component';

describe('SliderMenuCardComponent', () => {
  let component: SliderMenuCardComponent;
  let fixture: ComponentFixture<SliderMenuCardComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [SliderMenuCardComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(SliderMenuCardComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
