import { Component, OnInit, Input } from '@angular/core';
import { IonIcon } from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { chevronForwardOutline } from 'ionicons/icons';
import { Router } from '@angular/router';
import { StatusBadgeComponent } from '../status-badge/status-badge.component';
import { ProgressBarComponent } from '../progress-bar/progress-bar.component';

@Component({
  selector: 'app-child-card',
  templateUrl: './child-card.component.html',
  styleUrls: ['./child-card.component.scss'],
  imports: [IonIcon, StatusBadgeComponent, ProgressBarComponent],
  standalone: true,
})
export class ChildCardComponent implements OnInit {
  @Input() child: any;

  openDetails() {
    this.router.navigate(['/child-details'], {
      queryParams: {
        name: this.child.name
      }
    });
  }

  constructor(private router: Router) {
    addIcons({ chevronForwardOutline });
  }

  ngOnInit() {}
}
