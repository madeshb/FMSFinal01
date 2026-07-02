import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ShowUpcomingService } from './show-upcoming-service';

describe('ShowUpcomingService', () => {
  let component: ShowUpcomingService;
  let fixture: ComponentFixture<ShowUpcomingService>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ShowUpcomingService],
    }).compileComponents();

    fixture = TestBed.createComponent(ShowUpcomingService);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
