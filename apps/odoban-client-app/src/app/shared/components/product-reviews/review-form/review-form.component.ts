import { Component, Input } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ReCaptchaV3Service } from 'ng-recaptcha';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'odoban-web-experience-review-form',
  templateUrl: './review-form.component.html',
  styleUrl: './review-form.component.scss',
})
export class ReviewFormComponent {
  @Input() productImageURL!: string;
  @Input() productId!: string;

  value!: number;

  reviewForm: FormGroup;

  constructor(
    private fb: FormBuilder,
    private recaptchaV3Service: ReCaptchaV3Service,
    private httpClient: HttpClient
  ) {
    this.reviewForm = this.fb.group({
      rating: ['', [Validators.required]],
      title: ['', [Validators.required]],
      fullName: ['', [Validators.required]],
      review: ['', [Validators.required]],
      productId: [this.productId],
    });
  }

  onSubmit() {
    if (this.reviewForm.invalid) {
      Object.keys(this.reviewForm.controls).forEach((field) => {
        const control = this.reviewForm.get(field);
        control?.markAsTouched({ onlySelf: true });
      });
      console.log('Invalid');
      return;
    } else {
      this.recaptchaV3Service
        .execute('submitForm')
        .subscribe((token: string) => {
          const formData = {
            token: token,
            formName: 'reviewForm',
            formData: { ...this.reviewForm.value },
          };
          // Call the signup (or similar) method to handle the form submission
          this.signup(formData);
          console.log(formData);
        });
    }
  }

  signup(formData: any) {
    this.httpClient
      .post('http://localhost:1337/api/ezforms/submit', formData)
      .subscribe({
        next: (response) => {
          // Handle successful submission
          console.log('Form submitted successfully', response);
        },
        error: (error) => {
          if (error.error.score) {
            console.error(
              `Submission failed, score was too low: ${error.error.score}`
            );
            console.error('Error submitting form', error);
          }
        },
      });
  }
}
