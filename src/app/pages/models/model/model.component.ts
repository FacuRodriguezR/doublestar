import { ChangeDetectionStrategy, ChangeDetectorRef, Component, inject, OnInit, OnDestroy } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
// Ajusta la ruta
// Ajusta la ruta
import { Subscription } from 'rxjs';
import { NeumaticosService } from '../../../services/neumaticos.service';
import { SeoService } from '../../../services/seo.service';
// IMPORTANTE: Aquí importarías la info detallada de Doublestar si la tienes separada
// import { DOUBLESTAR_INFO } from '../../../model/doublestar-data'; 

export interface EtiquetaEU {
  consumo: string;
  mojado: string;
  ruidoDb: number;
  ruidoGrado: string;
}

export interface ProductTire {
  title: string;
  description: string;
  description2: string;
  caracteristicas: string;
  rendimientos: string;
  icon: string;
  bgImage: string;
  imageFeed: string;
  scores: Record<string, number | string>;
  etiquetaEU: EtiquetaEU;
}

@Component({
  selector: 'app-model',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './model.component.html',
  styleUrl: './model.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ModelComponent implements OnInit, OnDestroy {
  private route = inject(ActivatedRoute);
  private neumaticosSvc = inject(NeumaticosService);
  private seoService = inject(SeoService);
  private cdr = inject(ChangeDetectorRef);
  private routeSub!: Subscription;

  diseno: string = '';
  modelo: any = null;
  public infoFeature: ProductTire | null = null;

  ngOnInit(): void {
    this.routeSub = this.route.paramMap.subscribe(params => {
      this.diseno = params.get('id') || params.get('modelo') || '';

      this.modelo = null;
      this.infoFeature = null;

      if (this.diseno) {
        this.neumaticosSvc.getModelosJsonByDiseno(this.diseno).subscribe({
          next: data => {
            this.modelo = data;

            if (this.modelo && this.modelo.modelo) {
              // Aquí enlazamos con la información enriquecida (fondos, etiquetas EU, etc.)
              // Si tienes un archivo DOUBLESTAR_INFO, descomenta la siguiente línea:
              // const detalles = DOUBLESTAR_INFO[this.modelo.modelo];
              // if (detalles) this.infoFeature = detalles as ProductTire;
            }

            this.cdr.markForCheck();
          }
        });
      }
    });

    this.seoService.updateSeoData({
      title: `${this.diseno} | Neumáticos Doublestar`,
      description: `Descubre el rendimiento del neumático Doublestar ${this.diseno}. Tecnología de vanguardia para tu vehículo.`,
      keywords: `Doublestar ${this.diseno}, llanta ${this.diseno}, neumático Doublestar, neumáticos argentina, seguridad, agarre`,
      ogImage: '/assets/images/icons/doublestar-logo.webp' // Ajusta el logo
    });
  }

  ngOnDestroy(): void {
    if (this.routeSub) {
      this.routeSub.unsubscribe();
    }
  }

  getStrokeOffset(score: string | number): number {
    if (typeof score === 'string') {
      const parsed = parseFloat(score);
      if (isNaN(parsed)) return 175.9;
      score = parsed;
    }
    return 175.9 - (175.9 * score / 10);
  }
}