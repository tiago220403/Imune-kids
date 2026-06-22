import { Component, OnInit, Input } from '@angular/core';
import { IonIcon } from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { chevronForwardOutline } from 'ionicons/icons';

@Component({
  selector: 'app-campaign-card',
  templateUrl: './campaign-card.component.html',
  styleUrls: ['./campaign-card.component.scss'],
  imports: [IonIcon],
})
export class CampaignCardComponent implements OnInit {
  
  @Input() campaign: any;
  
  constructor() {}

  ngOnInit() {}
}
