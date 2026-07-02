import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ShowAssignedService } from './show-assigned-service';

describe('ShowAssignedService', () => {
  let component: ShowAssignedService;
  let fixture: ComponentFixture<ShowAssignedService>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ShowAssignedService],
    }).compileComponents();

    fixture = TestBed.createComponent(ShowAssignedService);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
