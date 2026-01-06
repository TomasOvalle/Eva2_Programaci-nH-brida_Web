import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonHeader, IonToolbar, IonTitle, IonContent, IonButtons, IonButton, IonIcon, IonFab, IonFabButton, IonSpinner } from '@ionic/angular/standalone';
import { TarjetaCitaComponent } from '../tarjeta-cita/tarjeta-cita.component';
import { Cita } from '../modelo/citas';
import { CitaServicio } from '../servicios/cita-servicio';
import { ConfiguracionServicio } from '../servicios/configuracion-servicio';
import { DbService } from '../servicios/db-service';
import { addIcons } from 'ionicons';
import { settingsOutline, listOutline } from 'ionicons/icons';
import { RouterLink } from '@angular/router';
import { Capacitor } from '@capacitor/core';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  standalone: true,
  imports: [
    CommonModule, IonHeader, IonToolbar, IonTitle, IonContent, IonButtons, IonButton, IonIcon,
    IonFab, IonFabButton, IonSpinner,
    TarjetaCitaComponent,
    RouterLink
  ]
})
export class HomePage implements OnInit {

  citaAleatoria: Cita | null = null
  permitirEliminar: boolean = false
  cargando: boolean = true

  constructor(
    private dbService: DbService,
    private citaService: CitaServicio,
    private configuracionService: ConfiguracionServicio
  ) {
    addIcons({ settingsOutline, listOutline });
  }

  async ngOnInit() {
    console.log("HomePage::ngOnInit")
    
    const platform = Capacitor.getPlatform();
    if (platform === "web") {
      await new Promise(resolve => setTimeout(resolve, 300));
    } else {
      while (!this.dbService.iniciado) {
        await new Promise(resolve => setTimeout(resolve, 100));
      }
    }
    
    await this.cargarConfiguracion()
    await this.cargarCitaAleatoria()

    this.cargando = false
  }

  async cargarConfiguracion() {
    this.permitirEliminar = await this.configuracionService.permitirEliminarEnInicio()
  }

  async cargarCitaAleatoria() {
    this.citaAleatoria = await this.citaService.getCitaAleatoria()
  }

  async eliminarCita(cita: Cita) {
    if (cita.id) {
      await this.citaService.eliminar(cita.id)
      await this.cargarCitaAleatoria()
    }
  }

  async actualizarCita() {
    await this.cargarCitaAleatoria()
  }
}