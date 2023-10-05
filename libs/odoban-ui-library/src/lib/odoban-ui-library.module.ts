import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { ButtonComponent } from './button/button.component';
import { ButtonModule } from 'primeng/button';

@NgModule({
  imports: [CommonModule, BrowserAnimationsModule, ButtonModule],
  declarations: [ButtonComponent],
  exports: [ButtonComponent],
})
export class OdobanUiLibraryModule {}
