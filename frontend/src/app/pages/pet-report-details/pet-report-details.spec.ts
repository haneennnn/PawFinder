import { ComponentFixture, TestBed } from '@angular/core/testing';
import { PetReportDetails } from './pet-report-details';

describe('PetReportDetails', () => {
  let component: PetReportDetails;
  let fixture: ComponentFixture<PetReportDetails>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PetReportDetails],
    }).compileComponents();

    fixture = TestBed.createComponent(PetReportDetails);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
