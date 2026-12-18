import { ChangeDetectionStrategy, Component, DestroyRef, inject, OnInit, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { switchMap } from 'rxjs';
import { NeumaticosService } from '../../../services/neumaticos.service';
import { SeoService } from '../../../services/seo.service';
import { Neumatico, slugModelo } from '../../../model/neumaticos-model';
import {
  Beneficio,
  MODELO_EXTRA,
  ModeloExtra,
  parseBeneficios,
  TIPO_POR_LINEA,
  TipoInfo,
  TIPOS,
} from '../../../model/tire-data';
import { urlAbsoluta, whatsappUrl } from '../../../config/site.config';

const CANTIDAD_IMAGENES = 6;

const NOMBRE_CATEGORIA: Record<string, string> = {
  auto: 'Auto',
  camioneta: 'Camioneta',
  utilitario: 'Utilitario',
  camion: 'Camión',
};

@Component({
  selector: 'app-model',
  imports: [RouterLink],
  templateUrl: './model.component.html',
  styleUrl: './model.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ModelComponent implements OnInit {
  private route = inject(ActivatedRoute);
  private neumaticosSvc = inject(NeumaticosService);
  private seoService = inject(SeoService);
  private destroyRef = inject(DestroyRef);

  readonly estado = signal<'cargando' | 'ok' | 'no-encontrado'>('cargando');
  readonly modelo = signal<Neumatico | null>(null);
  readonly tipo = signal<TipoInfo | null>(null);
  readonly extra = signal<ModeloExtra>({});
  readonly beneficios = signal<Beneficio[]>([]);
  readonly medidas = signal<string[]>([]);
  readonly galeria = signal<string[]>([]);
  readonly imagenActiva = signal<string>('');
  readonly linkWhatsapp = signal<string>('');
  /** Rodados disponibles, para el resumen del hero (ej.: "R16" o "R15 a R18") */
  readonly rodados = signal<string>('');

  ngOnInit(): void {
    this.route.paramMap
      .pipe(
        switchMap((params) => {
          this.estado.set('cargando');
          return this.neumaticosSvc.getModelosJsonByDiseno(params.get('id') ?? '');
        }),
        takeUntilDestroyed(this.destroyRef),
      )
      .subscribe({
        next: (data) => this.cargar(data ?? null),
        error: () => this.estado.set('no-encontrado'),
      });
  }

  nombreCategoria(cat: string): string {
    return NOMBRE_CATEGORIA[cat.toLowerCase()] ?? cat;
  }

  irAMedidas(): void {
    document.getElementById('medidas')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  seleccionarImagen(src: string): void {
    this.imagenActiva.set(src);
  }

  /** Oculta de la galería una imagen que no se pudo cargar */
  quitarImagen(src: string): void {
    this.galeria.update((lista) => lista.filter((s) => s !== src));
    if (this.imagenActiva() === src) {
      this.imagenActiva.set(this.galeria()[0] ?? '');
    }
  }

  private cargar(modelo: Neumatico | null): void {
    if (!modelo) {
      this.modelo.set(null);
      this.estado.set('no-encontrado');
      return;
    }

    const extra = MODELO_EXTRA[modelo.modelo] ?? {};
    const tipoKey = TIPO_POR_LINEA[modelo.subcategoty?.toUpperCase()];
    const tipo = tipoKey ? TIPOS[tipoKey] : null;

    this.modelo.set(modelo);
    this.extra.set(extra);
    this.tipo.set(tipo);
    this.beneficios.set(extra.beneficios ?? parseBeneficios(modelo.feature));
    this.medidas.set([
      ...new Set((modelo.measurement ?? '').split(',').map((m) => m.trim()).filter(Boolean)),
    ]);
    this.rodados.set(this.calcularRodados(this.medidas()));

    const galeria = this.armarGaleria(modelo.image);
    this.galeria.set(galeria);
    this.imagenActiva.set(galeria[0] ?? '');

    this.linkWhatsapp.set(
      whatsappUrl(`Hola, quiero consultar por el neumático Doublestar ${modelo.modelo}.`),
    );
    this.estado.set('ok');

    const descripcion =
      extra.descripcion ??
      `Neumático Doublestar ${modelo.modelo} para ${this.nombreCategoria(modelo.category).toLowerCase()}` +
        (tipo ? `, línea ${tipo.siglas} (${tipo.nombre}). ` : '. ') +
        `${this.medidas().length} medidas disponibles en Argentina.`;

    this.seoService.updateSeoData({
      title: `${modelo.modelo} | Neumáticos Doublestar`,
      description: descripcion,
      keywords: `Doublestar ${modelo.modelo}, neumático ${modelo.modelo}, neumáticos ${this.nombreCategoria(modelo.category)}, Doublestar Argentina`,
      ogImage: modelo.image,
      ogType: 'product',
      path: `/models/${modelo.category.toLowerCase()}/model/${slugModelo(modelo.modelo)}`,
      jsonLd: {
        '@type': 'Product',
        name: `Doublestar ${modelo.modelo}`,
        brand: { '@type': 'Brand', name: 'Doublestar' },
        category: `Neumáticos para ${this.nombreCategoria(modelo.category).toLowerCase()}`,
        description: descripcion,
        ...(galeria.length ? { image: galeria.map((src) => urlAbsoluta(src)) } : {}),
        ...(this.medidas().length
          ? {
              additionalProperty: {
                '@type': 'PropertyValue',
                name: 'Medidas disponibles',
                value: this.medidas().join(', '),
              },
            }
          : {}),
      },
    });
  }

  /** Extrae el rodado de cada medida (195/50R16 → 16, 12.00R24 → 24, 9.5R17.5 → 17.5) */
  private calcularRodados(medidas: string[]): string {
    const rodados = [
      ...new Set(
        medidas
          .map((m) => /R\s?(\d{2}(?:\.\d)?)/i.exec(m)?.[1])
          .filter((r): r is string => !!r)
          .map(Number),
      ),
    ].sort((a, b) => a - b);
    if (!rodados.length) return '';
    const min = rodados[0];
    const max = rodados[rodados.length - 1];
    return min === max ? `R${min}` : `R${min} a R${max}`;
  }

  /** Las imágenes siguen el patrón .../1-modelo-m.webp ... .../6-modelo-m.webp */
  private armarGaleria(imagen: string | undefined): string[] {
    if (!imagen) return [];
    if (!/\/1-[^/]+$/.test(imagen)) return [imagen];
    return Array.from({ length: CANTIDAD_IMAGENES }, (_, i) =>
      imagen.replace(/\/1-([^/]+)$/, `/${i + 1}-$1`),
    );
  }
}
