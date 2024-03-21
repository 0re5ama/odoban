import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ScentLandingPageComponent } from './  scent-landing-page.component';

describe('ScentLandingPageComponent', () => {
  let component: ScentLandingPageComponent;
  let fixture: ComponentFixture<ScentLandingPageComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ScentLandingPageComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(ScentLandingPageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
