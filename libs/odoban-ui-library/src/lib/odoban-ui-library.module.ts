import { CUSTOM_ELEMENTS_SCHEMA, NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { ButtonModule } from 'primeng/button';
import { SearchBarComponent } from './search-bar/search-bar.component';
import { InputTextModule } from 'primeng/inputtext';
import { StyleClassModule } from 'primeng/styleclass';
import { ButtonComponent } from './button/button.component';

@NgModule({
  imports: [
    CommonModule,
    BrowserAnimationsModule,
    ButtonModule,
    InputTextModule,
    StyleClassModule,
  ],
  declarations: [SearchBarComponent, ButtonComponent],
  exports: [SearchBarComponent, ButtonComponent],
})
export class OdobanUiLibraryModule {}
