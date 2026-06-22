import { TestBed } from '@angular/core/testing';

import { ChildService } from './child';

describe('Child', () => {
  let service: ChildService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ChildService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
