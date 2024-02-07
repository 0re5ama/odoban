import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HelpfulTipsAndTricksComponent } from './helpful-tips-and-tricks.component';

describe('HelpfulTipsAndTricksComponent', () => {
  let component: HelpfulTipsAndTricksComponent;
  let fixture: ComponentFixture<HelpfulTipsAndTricksComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [HelpfulTipsAndTricksComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(HelpfulTipsAndTricksComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
