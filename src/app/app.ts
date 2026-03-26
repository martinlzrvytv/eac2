import { Component } from '@angular/core';
import { Element } from './models/element.model';
import { DADES_MOCK } from './mocks/dades.mock';
import { LlistaElementsComponent } from './components/llista-elements/llista-elements';
import { BarraCercaComponent } from './components/barra-cerca/barra-cerca';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [LlistaElementsComponent, BarraCercaComponent],
  templateUrl: './app.html',
})
export class AppComponent {
  elements: Element[] = DADES_MOCK;

  elementsFiltrats: Element[] = DADES_MOCK;

  filtrar(text: string) {
    this.elementsFiltrats = this.elements.filter(e =>
      e.nom.toLowerCase().includes(text.toLowerCase())
    );
  }
}