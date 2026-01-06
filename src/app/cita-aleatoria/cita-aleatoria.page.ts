import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonContent, IonHeader, IonTitle, IonToolbar } from '@ionic/angular/standalone';

@Component({
  selector: 'app-cita-aleatoria',
  templateUrl: './cita-aleatoria.page.html',
  styleUrls: ['./cita-aleatoria.page.scss'],
  standalone: true,
  imports: [IonContent, IonHeader, IonTitle, IonToolbar, CommonModule, FormsModule]
})
export class CitaAleatoriaPage implements OnInit {

  constructor() { }

  ngOnInit() {
  }

}
