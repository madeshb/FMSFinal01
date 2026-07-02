import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ShowTechnician } from './show-technician';

describe('ShowTechnician', () => {
  let component: ShowTechnician;
  let fixture: ComponentFixture<ShowTechnician>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ShowTechnician],
    }).compileComponents();

    fixture = TestBed.createComponent(ShowTechnician);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
