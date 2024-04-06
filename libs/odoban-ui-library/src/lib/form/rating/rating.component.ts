import { Component, EventEmitter, forwardRef, HostBinding, Input, Output, ViewEncapsulation } from '@angular/core';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';

@Component({
  selector: 'owe-rating',
  templateUrl: './rating.component.html',
  styleUrls: ['./rating.component.scss'],
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => RatingComponent),
      multi: true
    }
  ],
  // TODO Find a solution to add back encapsulation.
  encapsulation: ViewEncapsulation.None,
})
export class RatingComponent implements ControlValueAccessor    {
  @Input() value: number = -1;

  @Input() readonly: boolean = false;

  @Input() styleClass: string = '';

  @Input() isTouched: boolean = false;

  @Input() isInvalid: boolean = false;

  rating: any;

  @HostBinding('class.ng-invalid') get invalid() {
    return this.isTouched && this.isInvalid;
  }

  onChange: any = () => {};
  onTouch: any = () => {};

  writeValue(value: any): void {
    if (value !== undefined) {
      this.value = value;
    }
  }

  registerOnChange(fn: any): void {
    this.onChange = fn;
  }

  registerOnTouched(fn: any): void {
    this.onTouch = fn;
  }

  updateValue(event: any) {
    this.value = event.value;
    this.onChange(this.value);
    this.onTouch();
  }


}
