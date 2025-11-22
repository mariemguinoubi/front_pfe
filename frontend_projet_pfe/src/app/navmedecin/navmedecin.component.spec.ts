import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NavmedecinComponent } from './navmedecin.component';

describe('NavmedecinComponent', () => {
  let component: NavmedecinComponent;
  let fixture: ComponentFixture<NavmedecinComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NavmedecinComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(NavmedecinComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
