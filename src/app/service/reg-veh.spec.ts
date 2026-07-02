import { TestBed } from '@angular/core/testing';

import { RegVeh } from './reg-veh';

describe('RegVeh', () => {
  let service: RegVeh;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(RegVeh);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
