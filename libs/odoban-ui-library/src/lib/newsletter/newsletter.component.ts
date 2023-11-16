import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup } from '@angular/forms';

@Component({
  selector: 'owe-newsletter',
  templateUrl: './newsletter.component.html',
  styleUrls: ['./newsletter.component.scss'],
})
export class NewsletterComponent implements OnInit {
  newsletterFormGroup: FormGroup | undefined;

  ngOnInit() {
    this.newsletterFormGroup = new FormGroup({
      name: new FormControl<string | null>(null),
      email: new FormControl<string | null>(null),
    });
  }
}
