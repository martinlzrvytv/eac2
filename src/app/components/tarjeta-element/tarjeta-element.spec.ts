import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TarjetaElement } from './tarjeta-element';

describe('TarjetaElement', () => {
  let component: TarjetaElement;
  let fixture: ComponentFixture<TarjetaElement>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TarjetaElement],
    }).compileComponents();

    fixture = TestBed.createComponent(TarjetaElement);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
