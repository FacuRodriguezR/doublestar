import { Component, signal, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-carousel-modelos',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './carousel-modelos.component.html',
  styleUrl: './carousel-modelos.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class CarouselModelos {
  currentIndex = signal(0);

  // Arreglo de productos
  productos = [
    {
      title: 'DH03',
      tag: 'PCR',
      image: 'assets/images/neumaticos/DH03/1-dh03-m.webp',
      routerPath: '/models/auto/model/DH03'
    },
    {
      title: 'DSS02',
      tag: 'PCR',
      image: 'assets/images/neumaticos/DSS02/1-dss02-m.webp',
      routerPath: '/models/camioneta/model/DSS02'
    },
    {
      title: 'DH08',
      tag: 'PCR',
      image: 'assets/images/neumaticos/DH08/1-dh08-m.webp',
      routerPath: '/models/auto/model/DH08'
    },
    {
      title: 'DSR165',
      tag: 'TBR',
      image: 'assets/images/neumaticos/DSR165/1-dsr165-m.webp',
      routerPath: '/models/camion/model/DSR165'
    }
  ];

  scrollLeft(element: HTMLElement): void {
    // Desplaza el ancho aproximado de una tarjeta + el gap
    element.scrollBy({ left: -350, behavior: 'smooth' });
  }

  // Mueve el carrusel hacia la derecha
  scrollRight(element: HTMLElement): void {
    element.scrollBy({ left: 350, behavior: 'smooth' });
  }

  // Lógica del carrusel corregida apuntando a "productos"
  next() {
    this.currentIndex.update(index =>
      index === this.productos.length - 1 ? 0 : index + 1
    );
  }

  prev() {
    this.currentIndex.update(index =>
      index === 0 ? this.productos.length - 1 : index - 1
    );
  }

  goTo(index: number) {
    this.currentIndex.set(index);
  }
}