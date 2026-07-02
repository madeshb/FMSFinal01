import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ShowParticularvhistory } from './show-particularvhistory';

describe('ShowParticularvhistory', () => {
  let component: ShowParticularvhistory;
  let fixture: ComponentFixture<ShowParticularvhistory>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ShowParticularvhistory],
    }).compileComponents();

    fixture = TestBed.createComponent(ShowParticularvhistory);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
