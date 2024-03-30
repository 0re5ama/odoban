import { Component, OnInit, ViewEncapsulation } from '@angular/core';
import { ContactState } from '../../store/contact/contact.state';
import { Select, Store } from '@ngxs/store';
import * as ContactActions from '../../store/contact/contact.actions';
import { Contact } from '../../model/contact.model';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ReCaptchaV3Service } from 'ng-recaptcha';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'odoban-web-experience-contact-us',
  templateUrl: './contact-us.component.html',
  styleUrl: './contact-us.component.scss',
  encapsulation: ViewEncapsulation.None,
})
export class ContactUsComponent{
  contactForm: FormGroup;

  // @ts-ignore
  @Select(ContactState.contact) contact$: Observable<Contact>;

  contact = {} as Contact;
  constructor(private store: Store,
              private fb: FormBuilder,
              private recaptchaV3Service: ReCaptchaV3Service,
              private httpClient: HttpClient) {
    this.initData();
    this.setData();
    this.contactForm = this.fb.group({
      fullName: ['', [Validators.required]],
      email: ['', [Validators.required, Validators.email]],
      phone: ['', [Validators.required]],
      message: ['', [Validators.required]]
    });
  }

  initData() {
    this.store.dispatch(new ContactActions.FetchAll());
  }

  setData() {
    this.contact$.subscribe((contact: Contact) => {
      this.contact = contact;
    });
  }

  onSubmit() {
    if (this.contactForm.invalid) {
      Object.keys(this.contactForm.controls).forEach(field => {
        const control = this.contactForm.get(field);
        control?.markAsTouched({ onlySelf: true });
      });
      return;
    } else {
      console.log(this.contactForm.value);
      this.recaptchaV3Service.execute('submitForm').subscribe((token: string) => {
        // Prepare the form data with the reCAPTCHA token
        const formData = {
          token: token,
          formName: 'contactForm',
          formData: {...this.contactForm.value},
        };
        // Call the signup (or similar) method to handle the form submission
        this.signup(formData);
        console.log(formData)
      });
    }
  }

  signup(formData: any) {
    this.httpClient.post('http://localhost:1337/api/ezforms/submit', formData).subscribe({
      next: (response) => {
        // Handle successful submission
        console.log('Form submitted successfully', response);
      },
      error: (error) => {
        if (error.error.score) {
          // If the server returns the score, you could use it to decide what to do
          // For example, asking the user to try again or perform another action
          console.error(`Submission failed, score was too low: ${error.error.score}`);
          // Implement additional user feedback based on low score here
        } else {
          // Handle other errors
          console.error('Error submitting form', error);
        }
      }
    });
  }
}
