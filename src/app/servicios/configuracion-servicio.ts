import { Injectable } from '@angular/core';
import { DbService } from './db-service';
import { StorageService } from './storage-service';
import { Capacitor } from '@capacitor/core';

@Injectable({
  providedIn: 'root'
})
export class ConfiguracionServicio {
  private platform: string = "";
  private PERMITIR_ELIMINAR_KEY = 'permitir_eliminar_en_inicio';

  constructor(
    private dbService: DbService,
    private storageService: StorageService
  ) {
    this.platform = Capacitor.getPlatform();
  }

  async permitirEliminarEnInicio(): Promise<boolean> {
    if (this.platform === "web") {
      while (!this.storageService.iniciado) {
        await new Promise(resolve => setTimeout(resolve, 50));
      }
      const valor = await this.storageService.get(this.PERMITIR_ELIMINAR_KEY);
      return valor === true;
    } else {
      // Aquí iría la lógica con SQLite para Android
      // Por ahora retornamos false
      return false;
    }
  }

  async setPermitirEliminarEnInicio(valor: boolean) {
    if (this.platform === "web") {
      await this.storageService.set(this.PERMITIR_ELIMINAR_KEY, valor);
    } else {
      // Aquí iría la lógica con SQLite para Android
    }
  }
}
