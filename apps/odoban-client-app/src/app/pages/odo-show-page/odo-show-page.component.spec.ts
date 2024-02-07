import { ComponentFixture, TestBed } from '@angular/core/testing';
import { OdoShowPageComponent } from './odo-show-page.component';

describe('OdoShowPageComponent', () => {
  let component: OdoShowPageComponent;
  let fixture: ComponentFixture<OdoShowPageComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [OdoShowPageComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(OdoShowPageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
