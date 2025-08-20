import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Paramcomponent } from './paramcomponent';

describe('Paramcomponent', () => {
  let component: Paramcomponent;
  let fixture: ComponentFixture<Paramcomponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Paramcomponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Paramcomponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
