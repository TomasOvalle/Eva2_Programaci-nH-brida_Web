import { Injectable } from '@angular/core';
import { Cita } from '../modelo/citas';
import { DbService } from './db-service';
import { StorageService } from './storage-service';
import { Capacitor } from '@capacitor/core';

@Injectable({
  providedIn: 'root',
})
export class CitaServicio {

  private platform: string = "";
  private STORAGE_KEY = 'citas';

  constructor(
    private dbService:DbService,
    private storageService: StorageService
  ) {
    this.platform = Capacitor.getPlatform();
    console.log('CitaService - Plataforma detectada:', this.platform);
  }

async agregarCita(cita: Cita) {
  console.log('agregarCita - platform:', this.platform);
  if (this.platform === "web") {
    await this._agregarCitaWeb(cita);  // ← Faltaba el await
  } else {
    await this.dbService.insertar(cita);
  }
}

async getCitas(): Promise<Cita[]> {
  console.log('getCitas - platform:', this.platform);
  if (this.platform === "web") {
    return await this._getCitasWeb();  // ← DEBE ir aquí para web
  } else {
    return await this.dbService.obtenerTodas();  // ← Solo para Android
  }
}

  async getCitaAleatoria(): Promise<Cita | null> {
    const citas = await this.getCitas()
    if (citas.length === 0) return null
    const indice = Math.floor(Math.random() * citas.length)
    return citas[indice]
  }

  async editar(cita:Cita) {
    await this.dbService.actualizar(cita)
  }

async eliminar(id: number) {
  console.log('eliminarCita - platform:', this.platform);
  if (this.platform === "web") {
    await this._eliminarCitaWeb(id);  // ← Faltaba el await
  } else {
    await this.dbService.eliminar(id);
  }
}

  // Métodos para Web usando Ionic Storage
  private async _getCitasWeb(): Promise<Cita[]> {
    while (!this.storageService.iniciado) {
      await new Promise(resolve => setTimeout(resolve, 50));
    }
    const citas = await this.storageService.get(this.STORAGE_KEY);
    return citas || [];
  }

  private async _agregarCitaWeb(cita: Cita) {
    const citas = await this._getCitasWeb();
    const nuevoId = citas.length > 0 ? Math.max(...citas.map(c => c.id || 0)) + 1 : 1;
    cita.id = nuevoId;
    citas.push(cita);
    await this.storageService.set(this.STORAGE_KEY, citas);
  }

  private async _eliminarCitaWeb(id: number) {
    const citas = await this._getCitasWeb();
    const citasFiltradas = citas.filter(c => c.id !== id);
    await this.storageService.set(this.STORAGE_KEY, citasFiltradas);
  }
}
