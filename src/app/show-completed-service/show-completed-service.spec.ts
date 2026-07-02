import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ShowCompletedService } from './show-completed-service';

describe('ShowCompletedService', () => {
  let component: ShowCompletedService;
  let fixture: ComponentFixture<ShowCompletedService>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ShowCompletedService],
    }).compileComponents();

    fixture = TestBed.createComponent(ShowCompletedService);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
