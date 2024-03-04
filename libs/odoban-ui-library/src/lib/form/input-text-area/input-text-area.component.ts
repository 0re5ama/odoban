import { Component, forwardRef, Input } from '@angular/core';
import { NG_VALUE_ACCESSOR, ControlValueAccessor } from '@angular/forms';


@Component({
  selector: 'owe-input-text-area',
  templateUrl: './input-text-area.component.html',
  styleUrl: './input-text-area.component.scss',
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => InputTextAreaComponent),
      multi: true
    }
  ]
})
export class InputTextAreaComponent implements ControlValueAccessor {
  @Input() controlName!: string;
  @Input() placeholder = ''

  onChange: any = () => {};
  onTouch: any = () => {};

  writeValue(val: any): void {
    // Handle value change
  }

  registerOnChange(fn: any): void {
    this.onChange = fn;
  }

  registerOnTouched(fn: any): void {
    this.onTouch = fn;
  }
}
