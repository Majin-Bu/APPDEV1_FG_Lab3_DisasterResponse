import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EvacuationCenterComponent } from './evacuation-center.component';

describe('EvacuationCenterComponent', () => {
  let component: EvacuationCenterComponent;
  let fixture: ComponentFixture<EvacuationCenterComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EvacuationCenterComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EvacuationCenterComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
