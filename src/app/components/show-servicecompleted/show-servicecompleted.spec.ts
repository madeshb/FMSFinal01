import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ShowServicecompleted } from './show-servicecompleted';

describe('ShowServicecompleted', () => {
  let component: ShowServicecompleted;
  let fixture: ComponentFixture<ShowServicecompleted>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ShowServicecompleted],
    }).compileComponents();

    fixture = TestBed.createComponent(ShowServicecompleted);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
