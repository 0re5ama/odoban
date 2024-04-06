import { ComponentFixture, TestBed } from '@angular/core/testing';
import { SprayPageComponent } from './spray-page.component';

describe('SprayPageComponent', () => {
  let component: SprayPageComponent;
  let fixture: ComponentFixture<SprayPageComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SprayPageComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(SprayPageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
