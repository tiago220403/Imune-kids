import { Component, OnInit, Input } from '@angular/core';
import { NgClass } from '@angular/common';

@Component({
  selector: 'app-status-badge',
  templateUrl: './status-badge.component.html',
  styleUrls: ['./status-badge.component.scss'],
  imports: [NgClass],
  standalone: true,
})
export class StatusBadgeComponent implements OnInit {
  @Input() status = '';
  @Input() count = 0;

  constructor() {}

  ngOnInit() {}
}
