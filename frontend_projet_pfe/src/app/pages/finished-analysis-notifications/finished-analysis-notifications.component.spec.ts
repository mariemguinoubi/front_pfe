import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FinishedAnalysisNotificationsComponent } from './finished-analysis-notifications.component';

describe('FinishedAnalysisNotificationsComponent', () => {
  let component: FinishedAnalysisNotificationsComponent;
  let fixture: ComponentFixture<FinishedAnalysisNotificationsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FinishedAnalysisNotificationsComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FinishedAnalysisNotificationsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
