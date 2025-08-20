import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Eone } from './eone';

describe('Eone', () => {
  let component: Eone;
  let fixture: ComponentFixture<Eone>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Eone]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Eone);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
