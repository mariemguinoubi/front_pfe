import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RapportMedicalComponent } from './rapport-medical.component';

describe('RapportMedicalComponent', () => {
  let component: RapportMedicalComponent;
  let fixture: ComponentFixture<RapportMedicalComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RapportMedicalComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RapportMedicalComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
