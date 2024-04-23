import { Component, forwardRef, HostBinding, Input } from '@angular/core';
import { NG_VALUE_ACCESSOR } from '@angular/forms';


@Component({
  selector: 'owe-input-text-area',
  templateUrl: './input-text-area.component.html',
  styleUrl: './input-text-area.component.scss',
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => InputTextAreaComponent),
      multi: true,
    },
  ],
})
export class InputTextAreaComponent {
  @Input() isTouched: boolean = false;
  @Input() isInvalid: boolean = false;
  @Input() placeholder!: string;

  private _value: string = '';

  @HostBinding('class.ng-invalid') get invalid() {
    return this.isTouched && this.isInvalid;
  }

  set value(val: string) {
    this._value = val;
    this.onChange(val);
    this.onTouch(val);
  }

  get value(): string {
    return this._value;
  }

  onChange: any = () => {};
  onTouch: any = () => {};

  writeValue(value: any): void {
    if (value !== undefined && value !== null) {
      this._value = value;
    }
  }

  registerOnChange(fn: any): void {
    this.onChange = fn;
  }

  registerOnTouched(fn: any): void {
    this.onTouch = fn;
  }

  // Ensure to call this method when the textarea value changes
  onInput(event: Event): void {
    this.value = (event.target as HTMLTextAreaElement).value;
  }
}
