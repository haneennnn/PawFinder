import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FoundPetReportDetails } from './found-pet-report-details';

describe('FoundPetReportDetails', () => {
  let component: FoundPetReportDetails;
  let fixture: ComponentFixture<FoundPetReportDetails>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FoundPetReportDetails],
    }).compileComponents();

    fixture = TestBed.createComponent(FoundPetReportDetails);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
