import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Etwo } from './etwo';

describe('Etwo', () => {
  let component: Etwo;
  let fixture: ComponentFixture<Etwo>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Etwo]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Etwo);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
