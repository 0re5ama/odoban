import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ScentPageComponent } from './scent-page.component';

describe('ScentPageComponent', () => {
  let component: ScentPageComponent;
  let fixture: ComponentFixture<ScentPageComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ScentPageComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(ScentPageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
