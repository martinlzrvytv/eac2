import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Element } from '../../models/element.model';
import { TarjetaElementComponent } from '../tarjeta-element/tarjeta-element';

@Component({
  selector: 'app-llista-elements',
  standalone: true,
  imports: [CommonModule, TarjetaElementComponent],
  templateUrl: './llista-elements.html',
})
export class LlistaElementsComponent {

  @Input() elements: Element[] = [];

  // 🔥 trackBy per optimització
  trackById(index: number, item: Element): number {
    return item.id;
  }

}