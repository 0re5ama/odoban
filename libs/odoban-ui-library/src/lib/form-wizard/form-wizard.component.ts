import { Component, ViewEncapsulation } from '@angular/core';
import { MenuItem, MessageService } from 'primeng/api';
import { Subscription } from 'rxjs';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'owe-form-wizard',
  templateUrl: './form-wizard.component.html',
  styleUrl: './form-wizard.component.scss',
  encapsulation: ViewEncapsulation.None,
})
export class FormWizardComponent {
  currStep: number = 0;
  items: MenuItem[] = [
    {
      label: 'Personal Details',
      routerLink: 'personal',
    },
    {
      label: 'Join our Facebook Group',
      routerLink: 'seat',
    },
  ];

  nextStep() {
    this.currStep += 1;
  }
}
