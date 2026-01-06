import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonContent, IonHeader, IonTitle, IonToolbar, IonButtons, IonButton, IonIcon } from '@ionic/angular/standalone';
import { FormularioDeCitasComponent } from '../formulario-de-citas/formulario-de-citas.component';
import { ListaDeCitasComponent } from '../lista-de-citas/lista-de-citas.component';
import { Cita } from '../modelo/citas';
import { CitaServicio } from '../servicios/cita-servicio';
import { DbService } from '../servicios/db-service';
import { addIcons } from 'ionicons';
import { arrowBackOutline } from 'ionicons/icons';
import { RouterLink } from '@angular/router';
import { Capacitor } from '@capacitor/core';

@Component({
  selector: 'app-gestion-de-citas',
  templateUrl: './gestion-de-citas.page.html',
  styleUrls: ['./gestion-de-citas.page.scss'],
  standalone: true,
  imports: [
    IonContent, IonHeader, IonTitle, IonToolbar, IonButtons, IonButton, IonIcon,
    CommonModule, FormsModule,
    FormularioDeCitasComponent, ListaDeCitasComponent, RouterLink
  ]
})
export class GestionDeCitasPage implements OnInit {

  todasLasCitas: Cita[] = []

  constructor(
    private dbService: DbService,
    private citaService: CitaServicio
  ) {
    addIcons({ arrowBackOutline });
  }

  async ngOnInit() {
    // Esperar a que la DB esté lista
const platform = Capacitor.getPlatform();
if (platform !== "web") {
  while (!this.dbService.iniciado) {
    await new Promise(resolve => setTimeout(resolve, 100));
  }
}
    await this.actualizar()
  }

  async actualizar() {
    console.log("Actualizando lista de citas...")
    this.todasLasCitas = await this.citaService.getCitas()
  }

  async agregarCita(cita: Cita) {
    await this.citaService.agregarCita(cita)
    await this.actualizar()
  }

  async eliminarCita(cita: Cita) {
    if (cita.id) {
      await this.citaService.eliminar(cita.id)
      await this.actualizar()
    }
  }
}
