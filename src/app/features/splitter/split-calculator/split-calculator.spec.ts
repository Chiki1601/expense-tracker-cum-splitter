import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SplitCalculator } from './split-calculator';

describe('SplitCalculator', () => {
  let component: SplitCalculator;
  let fixture: ComponentFixture<SplitCalculator>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SplitCalculator],
    }).compileComponents();

    fixture = TestBed.createComponent(SplitCalculator);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
