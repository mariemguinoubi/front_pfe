import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AnalyseReportComponent } from './analyse-report.component';

describe('AnalyseReportComponent', () => {
  let component: AnalyseReportComponent;
  let fixture: ComponentFixture<AnalyseReportComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AnalyseReportComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AnalyseReportComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
