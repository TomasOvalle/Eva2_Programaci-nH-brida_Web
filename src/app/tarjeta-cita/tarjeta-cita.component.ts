import { Component, OnInit, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonCard, IonCardHeader, IonCardTitle, IonCardSubtitle, IonCardContent, IonButton, IonIcon } from '@ionic/angular/standalone';
import { Cita } from '../modelo/citas';
import { addIcons } from 'ionicons';
import { trashOutline, refreshOutline } from 'ionicons/icons';

@Component({
  selector: 'app-tarjeta-cita',
  templateUrl: './tarjeta-cita.component.html',
  styleUrls: ['./tarjeta-cita.component.scss'],
  standalone: true,
  imports: [CommonModule, IonCard, IonCardHeader, IonCardTitle, IonCardSubtitle, IonCardContent, IonButton, IonIcon]
})
export class TarjetaCitaComponent implements OnInit {

  @Input() cita?: Cita
  @Input() mostrarEliminar: boolean = false
  @Output() onEliminar = new EventEmitter<Cita>()
  @Output() onActualizar = new EventEmitter<void>()

  constructor() {
    addIcons({ trashOutline, refreshOutline });
  }

  ngOnInit() {
    console.log("TarjetaCitaComponent::ngOnInit()")
    console.log("Cita recibida:", this.cita);
  }

  eliminarCita() {
    if (this.cita) {
      this.onEliminar.emit(this.cita)
    }
  }

  actualizarCita() {
    this.onActualizar.emit()
  }
}
