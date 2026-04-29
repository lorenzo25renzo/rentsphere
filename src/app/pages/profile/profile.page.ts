import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  IonContent,
  IonHeader,
  IonToolbar,
  IonTitle,
  IonList,
  IonItem,
  IonLabel,
  IonIcon,
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import {
  personOutline,
  homeOutline,
  timeOutline,
  cardOutline,
  chevronForwardOutline,
  locationOutline,
} from 'ionicons/icons';

@Component({
  selector: 'app-profile',
  templateUrl: './profile.page.html',
  styleUrls: ['./profile.page.scss'],
  standalone: true,
  imports: [
    CommonModule,
    IonContent,
    IonHeader,
    IonToolbar,
    IonTitle,
    IonList,
    IonItem,
    IonLabel,
    IonIcon,
  ],
})
export class ProfilePage {
  menuItems = [
    {
      label: 'Account Settings',
      icon: 'person-outline',
      route: '/account-settings',
    },
    {
      label: 'My Listings',
      icon: 'home-outline',
      subtitle: '(for users listing property)',
      route: '/my-listings',
    },
    {
      label: 'Rental History',
      icon: 'time-outline',
      route: '/rental-history',
    },
    {
      label: 'Payment Methods',
      icon: 'card-outline',
      route: '/payment-methods',
    },
  ];

  constructor() {
    addIcons({
      personOutline,
      homeOutline,
      timeOutline,
      cardOutline,
      chevronForwardOutline,
      locationOutline,
    });
  }
}