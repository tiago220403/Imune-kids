import { Component } from '@angular/core';
import {
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
} from '@ionic/angular/standalone';
import { ExploreContainerComponent } from '../explore-container/explore-container.component';
import { VaccineService } from '../services/vaccine';

@Component({
  selector: 'app-tab3',
  templateUrl: 'tab3.page.html',
  styleUrls: ['tab3.page.scss'],
  imports: [IonContent],
  standalone: true,
})
export class Tab3Page {
  vaccines: any[] = [];

  constructor(private vaccineService: VaccineService) {
    this.vaccines = this.vaccineService.getVaccines();
  }

  ngOnInit() {}
}
