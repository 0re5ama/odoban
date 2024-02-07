import { ComponentFixture, TestBed } from '@angular/core/testing';
import { OdoBanditsPageComponent } from './odo-bandits-page.component';

describe('OdoBanditsPageComponent', () => {
  let component: OdoBanditsPageComponent;
  let fixture: ComponentFixture<OdoBanditsPageComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [OdoBanditsPageComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(OdoBanditsPageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
