import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TitleTextCardComponent } from './title-text-card.component';

describe('TitleTextCardComponent', () => {
  let component: TitleTextCardComponent;
  let fixture: ComponentFixture<TitleTextCardComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [TitleTextCardComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(TitleTextCardComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
