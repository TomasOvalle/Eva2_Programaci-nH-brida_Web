import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonContent, IonHeader, IonTitle, IonToolbar, IonButtons, IonButton, IonIcon, IonList, IonItem, IonLabel, IonToggle } from '@ionic/angular/standalone';
import { ConfiguracionServicio } from '../servicios/configuracion-servicio';
import { DbService } from '../servicios/db-service';
import { addIcons } from 'ionicons';
import { arrowBackOutline } from 'ionicons/icons';
import { RouterLink } from '@angular/router';
import { Capacitor } from '@capacitor/core';

@Component({
  selector: 'app-configuracion',
  templateUrl: './configuraciones.page.html',
  styleUrls: ['./configuraciones.page.scss'],
  standalone: true,
  imports: [
    IonContent, IonHeader, IonTitle, IonToolbar, IonButtons, IonButton, IonIcon,
    IonList, IonItem, IonLabel, IonToggle,
    CommonModule, FormsModule, RouterLink
  ]
})
export class ConfiguracionesPage implements OnInit {

  permitirEliminar: boolean = false

  constructor(
    private dbService: DbService,
    private configuracionService: ConfiguracionServicio
  ) {
    addIcons({ arrowBackOutline });
  }

  async ngOnInit() {
    const platform = Capacitor.getPlatform();
      if (platform !== "web") {
      while (!this.dbService.iniciado) {
      await new Promise(resolve => setTimeout(resolve, 100));
      }
    }
    this.permitirEliminar = await this.configuracionService.permitirEliminarEnInicio()
  }

  async cambiarConfiguracion(event: any) {
    const valor = event.detail.checked
    await this.configuracionService.setPermitirEliminarEnInicio(valor)
    this.permitirEliminar = valor
  }
}
