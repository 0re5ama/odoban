import { ComponentFixture, TestBed } from '@angular/core/testing';
import { InfoCoupleCardsComponent } from './info-couple-cards.component';

describe('InfoCoupleCardsComponent', () => {
  let component: InfoCoupleCardsComponent;
  let fixture: ComponentFixture<InfoCoupleCardsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [InfoCoupleCardsComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(InfoCoupleCardsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
