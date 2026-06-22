import { Component } from '@angular/core';
import {
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent, IonIcon } from '@ionic/angular/standalone';
import { ExploreContainerComponent } from '../explore-container/explore-container.component';
import { ChildCardComponent } from '../components/child-card/child-card.component';
import { ChildService } from '../services/child';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-tab2',
  templateUrl: 'tab2.page.html',
  styleUrls: ['tab2.page.scss'],
  imports: [IonContent, ChildCardComponent, FormsModule],
})
export class Tab2Page {
  searchTerm = '';

  get filteredChildren() {
    return this.children.filter((child) =>
      child.name.toLowerCase().includes(this.searchTerm.toLowerCase()),
    );
  }

  get totalChildren() {
    return this.children.length;
  }

  get upToDateChildren() {
    return this.children.filter((child) => child.vaccineStatus === 'em-dia')
      .length;
  }

  get pendingChildren() {
    return this.children.filter((child) => child.vaccineStatus === 'pendentes')
      .length;
  }

  get delayedChildren() {
    return this.children.filter((child) => child.vaccineStatus === 'atrasadas')
      .length;
  }

  children = this.childService.getChildren();

  constructor(private childService: ChildService) {
    
  }
}
