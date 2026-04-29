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
  IonBadge,
  IonIcon,
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { createOutline, homeOutline } from 'ionicons/icons';

@Component({
  selector: 'app-messages',
  templateUrl: './messages.page.html',
  styleUrls: ['./messages.page.scss'],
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
    IonBadge,
    IonIcon,
  ],
})
export class MessagesPage {
  // ... keep the rest the same
  conversations = [
    {
      id: 1,
      name: 'Juan Dela Cruz',
      message: 'Is the apartment still available?',
      time: '5 min ago',
      unread: 0,
      avatar: 'assets/images/avatar1.jpg', // Place avatar image here
      isSystem: false,
    },
    {
      id: 2,
      name: 'Maria Santos',
      message: 'Your application has been received!',
      time: '1h ago',
      unread: 1,
      avatar: 'assets/images/avatar2.jpg', // Place avatar image here
      isSystem: false,
    },
    {
      id: 3,
      name: 'House Rent Admin',
      message: 'System update notification.',
      time: '2d ago',
      unread: 0,
      avatar: null,
      isSystem: true,
    },
  ];

  constructor() {
    addIcons({ createOutline, homeOutline });
  }
}