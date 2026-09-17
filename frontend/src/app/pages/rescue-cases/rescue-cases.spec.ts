import { ComponentFixture, TestBed } from '@angular/core/testing';
import { RescueCases } from './rescue-cases';

describe('RescueCases', () => {
  let component: RescueCases;
  let fixture: ComponentFixture<RescueCases>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RescueCases],
    }).compileComponents();

    fixture = TestBed.createComponent(RescueCases);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
