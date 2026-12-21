import { ChangeDetectionStrategy, Component, inject, OnInit } from '@angular/core';
import { CarouselComponent } from '../../shared/carousel/carousel.component';
import { BuscadorNeumaticosComponent } from '../../shared/buscador-neumaticos/buscador-neumaticos.component';
import { CarouselModelos } from '../../shared/carousel-modelos/carousel-modelos.component';
import { BannerTiposNeumaticosComponent } from '../../shared/banner-tipos-neumaticos/banner-tipos-neumaticos.component';
import { SeoService } from '../../services/seo.service';

@Component({
  selector: 'app-home',
  imports: [CarouselComponent, BuscadorNeumaticosComponent, CarouselModelos, BannerTiposNeumaticosComponent],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HomeComponent implements OnInit {
  private seo = inject(SeoService);

  ngOnInit(): void {
    this.seo.updateSeoData({
      title: 'Neumáticos Doublestar Argentina | Auto, SUV/Pick Up, Utilitario y Camión',
      description:
        'Neumáticos Doublestar para auto, SUV/pick up, utilitario y camión. Buscá tu medida y conocé la gama oficial importada por Guerrini Neumáticos.',
      keywords:
        'neumáticos Doublestar, Doublestar Argentina, neumáticos auto, neumáticos camioneta, neumáticos SUV, neumáticos pick up, neumáticos utilitario, neumáticos camión, Guerrini Neumáticos',
      path: '/home',
    });
  }
}
