import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Transacion } from './transacion';

describe('Transacion', () => {
  let component: Transacion;
  let fixture: ComponentFixture<Transacion>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Transacion],
    }).compileComponents();

    fixture = TestBed.createComponent(Transacion);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
