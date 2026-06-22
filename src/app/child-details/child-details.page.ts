import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {
  IonButtons,
  IonContent,
  IonHeader,
  IonTitle,
  IonToolbar, IonBackButton } from '@ionic/angular/standalone';
import { ActivatedRoute, Router } from '@angular/router';
import { ChildService } from '../services/child';
import { ProgressBarComponent } from '../components/progress-bar/progress-bar.component';
import { StatusBadgeComponent } from '../components/status-badge/status-badge.component';

@Component({
  selector: 'app-child-details',
  templateUrl: './child-details.page.html',
  styleUrls: ['./child-details.page.scss'],
  standalone: true,
  imports: [IonBackButton, 
    IonContent,
    IonToolbar,
    IonHeader,
    IonTitle,
    IonButtons,
    IonBackButton,
    CommonModule,
    FormsModule,
    ProgressBarComponent,
    StatusBadgeComponent
  ],
})
export class ChildDetailsPage implements OnInit {
  child: any;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private childService: ChildService,
  ) {
    {
      const name = this.route.snapshot.queryParamMap.get('name');

      this.child = this.childService
        .getChildren()
        .find((child) => child.name === name);
    }
  }

//Função para remover a criança criada
removeChild() {
  this.childService.removeChild(this.child.name);
  this.router.navigate(['/tabs/tab2']);
}

  ngOnInit() {}
}
