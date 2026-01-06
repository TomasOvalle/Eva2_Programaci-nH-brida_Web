import { Component, OnInit, EventEmitter, Output } from '@angular/core';
import { IonList, IonItem, IonInput, IonButton, IonIcon, IonText} from '@ionic/angular/standalone'
import { addIcons } from 'ionicons';
import { FormsModule } from '@angular/forms';
import { Cita } from '../modelo/citas';
import { addCircleOutline } from 'ionicons/icons';

@Component({
  selector: 'app-formulario-de-citas',
  templateUrl: './formulario-de-citas.component.html',
  styleUrls: ['./formulario-de-citas.component.scss'],
  standalone: true,
  imports: [FormsModule, IonList, IonItem, IonInput, IonButton, IonIcon, IonText]
})
export class FormularioDeCitasComponent  implements OnInit {

  @Output() onCitaAgregada = new EventEmitter<Cita>()
  
  cita: string = ""
  autor: string = ""

  constructor() {
    addIcons({ addCircleOutline });
  }

  ngOnInit() {}

  agregarCita() {
    const nuevaCita: Cita = {
      cita: this.cita,
      autor: this.autor
    }
    this.onCitaAgregada.emit(nuevaCita)
    this.cita = ""
    this.autor = ""
  }
}
