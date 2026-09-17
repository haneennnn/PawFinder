import { ComponentFixture, TestBed } from '@angular/core/testing';
import { PetReports } from './pet-reports';

describe('PetReports', () => {
  let component: PetReports;
  let fixture: ComponentFixture<PetReports>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PetReports],
    }).compileComponents();

    fixture = TestBed.createComponent(PetReports);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
