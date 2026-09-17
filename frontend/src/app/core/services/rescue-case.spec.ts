import { TestBed } from '@angular/core/testing';
import { RescueCase } from './rescue-case';

describe('RescueCase', () => {
  let service: RescueCase;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(RescueCase);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
