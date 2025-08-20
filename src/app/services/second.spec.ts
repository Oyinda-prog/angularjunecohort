import { TestBed } from '@angular/core/testing';

import { Second } from './second';

describe('Second', () => {
  let service: Second;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Second);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
