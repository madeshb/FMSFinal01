import { TestBed } from '@angular/core/testing';

 
import { ShowServicecompletedService  } from './service-completed';

describe('ServiceCompleted', () => {
  let service: ShowServicecompletedService ;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ShowServicecompletedService );
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
