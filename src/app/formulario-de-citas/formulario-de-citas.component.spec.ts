import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';

import { FormularioDeCitasComponent } from './formulario-de-citas.component';

describe('FormularioDeCitasComponent', () => {
  let component: FormularioDeCitasComponent;
  let fixture: ComponentFixture<FormularioDeCitasComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      imports: [FormularioDeCitasComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(FormularioDeCitasComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
