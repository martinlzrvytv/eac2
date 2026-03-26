import { Component, Input } from '@angular/core';
import { Element } from '../../models/element.model';

@Component({
  selector: 'app-tarjeta-element',
  standalone: true,
  templateUrl: './tarjeta-element.html',
  host: { 'style': 'display: contents;' }  
})
export class TarjetaElementComponent {
  @Input() element!: Element;
}