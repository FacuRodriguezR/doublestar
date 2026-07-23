import { ChangeDetectionStrategy, Component } from '@angular/core';
import { CarouselComponent } from '../../shared/carousel/carousel.component';
import { BuscadorNeumaticosComponent } from '../../shared/buscador-neumaticos/buscador-neumaticos.component';
import { CarouselModelos } from '../../shared/carousel-modelos/carousel-modelos.component';
import { BannerTiposNeumaticosComponent } from '../../shared/banner-tipos-neumaticos/banner-tipos-neumaticos.component';

@Component({
  selector: 'app-home',
  imports: [CarouselComponent, BuscadorNeumaticosComponent, CarouselModelos, BannerTiposNeumaticosComponent],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HomeComponent { }
