import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NavradioComponent } from './navradio.component';

describe('NavradioComponent', () => {
  let component: NavradioComponent;
  let fixture: ComponentFixture<NavradioComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NavradioComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(NavradioComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
