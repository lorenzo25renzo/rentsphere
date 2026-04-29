import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import {
  IonContent,
  IonSearchbar,
  IonGrid,
  IonRow,
  IonCol,
  IonCard,
  IonCardContent,
  IonIcon,
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { locationOutline } from 'ionicons/icons';

@Component({
  selector: 'app-home',
  templateUrl: './home.page.html',
  styleUrls: ['./home.page.scss'],
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    IonContent,
    IonSearchbar,
    IonGrid,
    IonRow,
    IonCol,
    IonCard,
    IonCardContent,
    IonIcon,
  ],
})
export class HomePage {
  properties = [
    {
      id: 1,
      title: 'Spacious Family Home',
      price: '₱18k/mo',
      location: 'Davao City',
      image: 'assets/images/property1.jpg',
    },
    {
      id: 2,
      title: 'Spacious Family Home',
      price: '₱18k/mo',
      location: 'Davao City',
      image: 'assets/images/property2.jpg',
    },
    {
      id: 3,
      title: 'Spacious Family Home',
      price: '₱18k/mo',
      location: 'Davao City',
      image: 'assets/images/property3.jpg',
    },
    {
      id: 4,
      title: 'Spacious Family Home',
      price: '₱18k/mo',
      location: 'Davao City',
      image: 'assets/images/property4.jpg',
    },
  ];

  constructor() {
    addIcons({ locationOutline });
  }
}