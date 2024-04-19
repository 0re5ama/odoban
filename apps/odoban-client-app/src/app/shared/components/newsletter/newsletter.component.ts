import { Component, HostListener, Input, OnInit } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import {NewsletterComponentModel} from './newsletter.component.model';
import { HttpClient } from '@angular/common/http';
import { ReCaptchaV3Service } from 'ng-recaptcha';

@Component({
  selector: 'odoban-web-experience-newsletter',
  templateUrl: './newsletter.component.html',
  styleUrl: './newsletter.component.scss',
})
export class NewsletterComponent implements OnInit {
  buttonClass = "secondary-button";

  @Input() newsletter: NewsletterComponentModel = {} as NewsletterComponentModel;
  newsletterForm: FormGroup;

  constructor(private fb: FormBuilder,
              private recaptchaV3Service: ReCaptchaV3Service,
              private httpClient: HttpClient) {
    this.newsletterForm = this.fb.group({
      name: ['', [Validators.required]],
      email: ['', [Validators.required, Validators.email]],
    })
  }
  ngOnInit() {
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

  onSubmit() {
    if (this.newsletterForm.invalid) {
      Object.keys(this.newsletterForm.controls).forEach(field => {
        const control = this.newsletterForm.get(field);
        control?.markAsTouched({ onlySelf: true });
      });
      return;
    } else {
      this.recaptchaV3Service.execute('submitForm').subscribe((token: string) => {
        const formData = {
          token: token,
          formName: 'newsletterForm',
          formData: {...this.newsletterForm.value},
        };
        // Call the signup (or similar) method to handle the form submission
        this.subscribe(formData);
        // console.log(formData)
      });
    }
  }

  subscribe(formData: any) {
    this.httpClient.post('http://localhost:1337/api/ezforms/submit', formData).subscribe({
      next: (response) => {
        // Handle successful submission
        console.log('Form submitted successfully', response);
      },
      error: (error) => {
        console.error('Error submitting form');
      }
    });
  }
}


