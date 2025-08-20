import { TestBed } from '@angular/core/testing';

import { Behaviorsubject } from './behaviorsubject';

describe('Behaviorsubject', () => {
  let service: Behaviorsubject;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Behaviorsubject);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
