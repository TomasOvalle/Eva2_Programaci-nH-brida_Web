import { Component, OnInit, Output, EventEmitter, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import {IonList, IonItem, IonLabel, IonButton, IonIcon } from '@ionic/angular/standalone'
import { Cita } from '../modelo/citas';
import { addIcons } from 'ionicons';
import { trashOutline } from 'ionicons/icons';


@Component({
  selector: 'app-lista-de-citas',
  templateUrl: './lista-de-citas.component.html',
  styleUrls: ['./lista-de-citas.component.scss'],
  standalone: true,
  imports: [CommonModule, IonList, IonItem, IonLabel, IonButton, IonIcon ]
})
export class ListaDeCitasComponent  implements OnInit {

  @Input() citas:Cita[] = []
  @Output() onEliminar = new EventEmitter<Cita>()

  constructor() { 
    addIcons({ trashOutline });
  }

  ngOnInit() {
    console.log("ListaDeCitasCOmponent::ngOnInit()")
  }

  ionViewWillEnter() {
    console.log("ListaDeCitasCOmponent::ionViewWillEnter()")
  }

  eliminarCita(cita: Cita) {
    this.onEliminar.emit(cita)
  }

}
