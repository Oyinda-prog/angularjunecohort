import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PipE } from './pip-e';

describe('PipE', () => {
  let component: PipE;
  let fixture: ComponentFixture<PipE>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PipE]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PipE);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
