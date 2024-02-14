import { Component, HostListener, OnInit } from '@angular/core';
import { FormControl, FormGroup } from '@angular/forms';

@Component({
  selector: 'owe-newsletter',
  templateUrl: './newsletter.component.html',
  styleUrls: ['./newsletter.component.scss'],
})
export class NewsletterComponent implements OnInit {
  newsletterFormGroup: FormGroup | undefined;
  buttonClass = "secondary-button";

  ngOnInit() {
    this.newsletterFormGroup = new FormGroup({
      name: new FormControl<string | null>(null),
      email: new FormControl<string | null>(null),
    });

    this.updateButtonClass();
  }

  @HostListener('window:resize', ['$event'])
  onResize(event: any) {
    this.updateButtonClass();
  }

  updateButtonClass() {
    const width = window.innerWidth;
    if (width < 768) {
      this.buttonClass = 'newsletter-mobile';
    } else {
      this.buttonClass = 'secondary-button';
    }
  }
}
