import { TestBed } from '@angular/core/testing';
import { FoundPetReport } from './found-pet-report';

describe('FoundPetReport', () => {
  let service: FoundPetReport;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(FoundPetReport);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
