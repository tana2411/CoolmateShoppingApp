import { TestBed } from '@angular/core/testing';

import { ShopmainService } from './shopmain.service';

describe('ShopmainService', () => {
  let service: ShopmainService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ShopmainService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
