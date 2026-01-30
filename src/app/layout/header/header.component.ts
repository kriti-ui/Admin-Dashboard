import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule],
  template: 
  `<nav class= "navbar navbar-dark bg-dark px-3">
  <span class= "navbar-brand">Finance Admin </span> `
})
export class HeaderComponent {

}
