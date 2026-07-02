import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ShowInProgressService } from './show-in-progress-service';

describe('ShowInProgressService', () => {
  let component: ShowInProgressService;
  let fixture: ComponentFixture<ShowInProgressService>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ShowInProgressService],
    }).compileComponents();

    fixture = TestBed.createComponent(ShowInProgressService);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
