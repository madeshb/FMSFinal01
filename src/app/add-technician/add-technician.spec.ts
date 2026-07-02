import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddTechnician } from './add-technician';

describe('AddTechnician', () => {
  let component: AddTechnician;
  let fixture: ComponentFixture<AddTechnician>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AddTechnician],
    }).compileComponents();

    fixture = TestBed.createComponent(AddTechnician);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
