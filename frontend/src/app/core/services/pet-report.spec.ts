import { TestBed } from '@angular/core/testing';
import { PetReport } from './pet-report';

describe('PetReport', () => {
  let service: PetReport;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(PetReport);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
