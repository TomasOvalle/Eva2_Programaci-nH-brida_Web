import { TestBed } from '@angular/core/testing';

import { CitaServicio } from './cita-servicio';

describe('CitaServicio', () => {
  let service: CitaServicio;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(CitaServicio);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
