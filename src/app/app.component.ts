import { Component, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { IonApp, IonRouterOutlet } from '@ionic/angular/standalone';
import { DbService } from './servicios/db-service';
import { StorageService } from './servicios/storage-service';
import { Capacitor } from '@capacitor/core';

@Component({
  selector: 'app-root',
  templateUrl: 'app.component.html',
  standalone: true,
  imports: [IonApp, IonRouterOutlet],
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class AppComponent {
  constructor(private dbService: DbService, private storageService: StorageService) {
    this.initializeApp();
  }

async initializeApp() {
  try {
    console.log('Iniciando aplicación...');
    
    const platform = Capacitor.getPlatform();
    
    if (platform === "web") {
      console.log('Plataforma WEB - usando Ionic Storage');
      
      // Esperar explícitamente a que Storage esté listo
      await this.storageService.init();
      
      // Esperar un momento adicional
      await new Promise(resolve => setTimeout(resolve, 200));
      
      // Agregar citas de ejemplo si no existen
      const citas = await this.storageService.get('citas');
      console.log('Citas existentes en storage:', citas);
      
      if (!citas || citas.length === 0) {
        console.log('Creando citas iniciales...');
        const citasIniciales = [
          { 
            id: 1, 
            cita: "El éxito consiste en obtener lo que se desea. La felicidad en disfrutar lo que se obtiene.", 
            autor: "Ralph Waldo Emerson" 
          },
          { 
            id: 2, 
            cita: "Las personas no son recordadas por el número de veces que fracasan, sino por el número de veces que tienen éxito.", 
            autor: "Thomas Edison" 
          }
        ];
        
        await this.storageService.set('citas', citasIniciales);
        console.log('Citas guardadas en storage');
        
        // Verificar que se guardaron
        const verificacion = await this.storageService.get('citas');
        console.log('Verificación - citas guardadas:', verificacion);
      }
    } else {
      console.log('Plataforma MÓVIL - usando SQLite');
      await this.dbService.iniciarPlugin();
    }
    
    console.log('Aplicación inicializada correctamente');
  } catch (error) {
    console.error('Error inicializando la app:', error);
  }
}
}
