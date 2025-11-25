import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ReliefDistributionComponent } from './relief-distribution.component';

describe('ReliefDistributionComponent', () => {
  let component: ReliefDistributionComponent;
  let fixture: ComponentFixture<ReliefDistributionComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ReliefDistributionComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ReliefDistributionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
