import { Component, OnInit, ViewEncapsulation } from '@angular/core';
import { ContactState } from '../../store/contact/contact.state';
import { Select, Store } from '@ngxs/store';
import * as ContactActions from '../../store/contact/contact.actions';
import { Contact } from '../../model/contact.model';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';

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
              private fb: FormBuilder) {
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
    }
    else {
      console.log(this.contactForm.value);
    }
  }
}
