import { Component } from '@angular/core';
import {
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonButtons,
  IonButton,
  IonIcon,
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { add, chevronForwardOutline } from 'ionicons/icons';
import { NgClass } from '@angular/common';
import { ChildCardComponent } from '../components/child-card/child-card.component';
import { CampaignCardComponent } from '../components/campaign-card/campaign-card.component';
import { AddChildModalComponent } from '../components/add-child-modal/add-child-modal.component';
import { Router } from '@angular/router';
import { ChildService } from '../services/child';
import { CampaignService } from '../services/campaign';

@Component({
  selector: 'app-tab1',
  templateUrl: 'tab1.page.html',
  styleUrls: ['tab1.page.scss'],
  imports: [
    IonHeader,
    IonToolbar,
    IonTitle,
    IonContent,
    ChildCardComponent,
    CampaignCardComponent,
    AddChildModalComponent,
  ],
})

//Paleta de cores
export class Tab1Page {
  avatarColors = ['#ABC270', '#FEC868', '#FDA769', '#473c33'];

  //Modal do botão adicionar criaça
  showAddChildModal = false;

  //Adiciona uma criança com nome e idade (escritos no modal) com avatarColor e as informações sobre as vacinas aleatoriamente
  addChild(childData: { name: string; age: string }) {
    const vaccineData = this.generateVaccineData();
    const newChild = {
      name: childData.name,
      initial: childData.name.charAt(0).toUpperCase(),
      age: childData.age,
      progress: vaccineData.progress,
      vaccineStatus: vaccineData.vaccineStatus,
      vaccineCount: vaccineData.vaccineCount,
      avatarColor: this.getRandomAvatarColor(),
      pendingVaccines: vaccineData.pendingVaccines,
    };

    this.childService.addChild(newChild);
    this.showAddChildModal = false;
  }

  children = this.childService.getChildren();

  //Card das campanhas
  campaigns: any[] = [];

  //Gera uma cor aleatória dentro da paleta de cores para o ícone da criança
  getRandomAvatarColor(): string {
    const index = Math.floor(Math.random() * this.avatarColors.length);

    return this.avatarColors[index];
  }

  //Gera informações sobre o status da vacina aleatoriamente
  getRandomPendingVaccines(count: number) {
    const vaccines = [
      'BCG',
      'Hepatite B',
      'Poliomielite',
      'Tríplice Viral',
      'Febre Amarela',
      'Pentavalente',
    ];

    return vaccines.sort(() => Math.random() - 0.5).slice(0, count);
  }

  generateVaccineData() {
    const progress = Math.floor(Math.random() * 101);

    if (progress === 100) {
      return {
        progress,
        vaccineStatus: 'em-dia',
        vaccineCount: 0,
        pendingVaccines: [],
      };
    }

    const vaccineCount = Math.floor(Math.random() * 5) + 1;

    if (progress < 60) {
      return {
        progress,
        vaccineStatus: 'atrasadas',
        vaccineCount,
        pendingVaccines: this.getRandomPendingVaccines(vaccineCount),
      };
    }

    return {
      progress,
      vaccineStatus: 'pendentes',
      vaccineCount,
      pendingVaccines: this.getRandomPendingVaccines(vaccineCount),
    };
  }

  //Vai para a tab4 (campanhas)
  goToCampaigns() {
    this.router.navigate(['/tabs/tab4']);
  }

  constructor(
    private router: Router,
    private childService: ChildService,
    private campaignService: CampaignService,
  ) {
    this.campaigns = this.campaignService.getCampaigns().slice(0, 2);

    addIcons({ add, chevronForwardOutline });
  }
}
