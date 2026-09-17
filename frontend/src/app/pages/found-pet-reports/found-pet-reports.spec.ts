import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FoundPetReports } from './found-pet-reports';

describe('FoundPetReports', () => {
  let component: FoundPetReports;
  let fixture: ComponentFixture<FoundPetReports>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FoundPetReports],
    }).compileComponents();

    fixture = TestBed.createComponent(FoundPetReports);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
