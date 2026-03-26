import { Component, EventEmitter, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-barra-cerca',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './barra-cerca.html'
})
export class BarraCercaComponent {

  text: string = '';

  @Output() cerca = new EventEmitter<string>();

  onSearch() {
    this.cerca.emit(this.text);
  }
}