import { ChangeDetectionStrategy, ChangeDetectorRef, Component, inject, OnInit } from '@angular/core';
import { NeumaticosService } from '../../services/neumaticos.service';
import { ActivatedRoute, RouterLink, RouterLinkActive } from '@angular/router';
import { Neumatico, slugModelo } from '../../model/neumaticos-model';
import { SeoService } from '../../services/seo.service';


@Component({
  selector: 'app-models',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './models.component.html',
  styleUrl: './models.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ModelsComponent implements OnInit {

  private neumaticosSvc = inject(NeumaticosService);
  private cdr = inject(ChangeDetectorRef);
  private route = inject(ActivatedRoute);
  seoService = inject(SeoService);

  modelos: Neumatico[] = [];
  readonly slug = slugModelo;
  categoria: string | null = '';
  imagenActual: string = '';

  public readonly infoPorCategoria: Record<string, any> = {
    'auto': {
      titulo: 'AUTO',
      descripcionGeneral: 'Los neumáticos Double Star para autos combinan tecnología de última generación con un diseño pensado para el manejo diario. <b>La calidad del compuesto y el diseño de banda garantizan estabilidad y agarre</b> en cualquier condición, ofreciendo confort, silencio y una conducción segura y eficiente.',
      tipos: [
        {
          siglas: 'UHP',
          nombre: 'Ultra High Performance / Ultra Alto Rendimiento',
          descripcion: 'Diseñados para vehículos deportivos y de alta gama, ofrecen máxima adherencia en curvas y frenadas, con compuestos de goma más blandos para una respuesta de manejo precisa.'
        },
        {
          siglas: 'HT',
          nombre: 'Highway Terrain / Terreno de Autopista o Asfalto',
          descripcion: 'Pensados para uso urbano y de ruta, priorizan el confort, el bajo ruido y una vida útil prolongada.'
        }
      ]
    },
    'camioneta': {
      titulo: 'SUV / PICK UP',
      descripcionGeneral: 'La línea Double Star para SUV y pick up está pensada para resistir mayores cargas y adaptarse a terrenos variados. <b>La estructura reforzada y el diseño de taco garantizan tracción</b> tanto en ciudad como en caminos exigentes, cuidando la integridad del vehículo en todo momento.',
      tipos: [
        {
          siglas: 'AT',
          nombre: 'All Terrain / Todo Terreno',
          descripcion: 'Uso mixto entre asfalto y caminos de tierra o ripio, con un diseño de banda más agresivo y flancos reforzados para resistir cortes, ideal para el uso diario y escapadas off-road.'
        },
        {
          siglas: 'MT',
          nombre: 'Mud Terrain / Terreno Fangoso',
          descripcion: 'Pensados para el off-road extremo, con bloques grandes que expulsan el barro y las piedras para mantener la tracción en los terrenos más difíciles.'
        }
      ]
    },
    'utilitario': {
      titulo: 'UTILITARIO',
      descripcionGeneral: 'Para vehículos comerciales, la línea Double Star VAN prioriza la resistencia estructural y la durabilidad kilométrica. <b>Están diseñados para soportar el peso constante y el uso intensivo</b> propio del transporte y el reparto diario.',
      tipos: [
        {
          siglas: 'VAN',
          nombre: 'Neumáticos Utilitarios / Comerciales o Carga Ligera',
          descripcion: 'Estructura reforzada (identificados con la letra "C") y compuesto resistente a la abrasión, pensados para soportar carga constante con máxima durabilidad.'
        }
      ]
    },
    'camion': {
      titulo: 'CAMIÓN',
      descripcionGeneral: 'La línea Double Star para camión y ómnibus está pensada para el transporte profesional. <b>Su construcción radial y sus compuestos resistentes al desgaste reducen el costo por kilómetro</b>, tanto en larga distancia como en uso regional y urbano.',
      tipos: [
        {
          siglas: 'LONG-HAUL',
          nombre: 'Larga distancia',
          descripcion: 'Dibujo longitudinal para estabilidad direccional y desgaste parejo en recorridos largos por ruta.'
        },
        {
          siglas: 'DRIVE',
          nombre: 'Eje de tracción',
          descripcion: 'Tacos transversales y diseño autolimpiante para máxima tracción en uso regional y urbano.'
        },
        {
          siglas: 'OFF ROAD',
          nombre: 'Fuera de ruta',
          descripcion: 'Tacos grandes, compuesto anti desgarro y talón reforzado para minería, obra y caminos de tierra o ripio con carga pesada.'
        },
        {
          siglas: 'LIGHT TRUCK',
          nombre: 'Camión liviano',
          descripcion: 'Para camiones livianos y minibuses en reparto urbano y regional, con desgaste parejo y buena estabilidad de manejo.'
        }
      ]
    }
  };

  /** Imagen de cabecera de cada categoría (public/assets/images/modelos) */
  private readonly imagenesPorCategoria: Record<string, string> = {
    'auto': '/assets/images/modelos/auto.webp',
    'camioneta': '/assets/images/modelos/camioneta.webp',
    'utilitario': '/assets/images/modelos/utilitario.webp',
    'camion': '/assets/images/modelos/camion.webp'
  };

  ngOnInit(): void {
    this.route.paramMap.subscribe(params => {
      const catParam = params.get('categoria');
      this.categoria = catParam;

      if (catParam) {
        const categoriaNormalizada = catParam.toLowerCase();

        this.imagenActual = this.imagenesPorCategoria[categoriaNormalizada] ?? '';

        this.cargarModelos(categoriaNormalizada);
        this.actualizarSeo(categoriaNormalizada);

        this.cdr.markForCheck();
      }
    });
  }

  private actualizarSeo(categoria: string): void {
    const info = this.infoPorCategoria[categoria];
    const nombre = info ? info.titulo.charAt(0) + info.titulo.slice(1).toLowerCase() : 'Modelos';
    const siglas = info ? info.tipos.map((t: { siglas: string }) => t.siglas).join(', ') : '';

    this.seoService.updateSeoData({
      title: `Neumáticos Doublestar para ${nombre.toLowerCase()}${siglas ? ` | ${siglas}` : ''}`,
      description: info
        ? `Catálogo de neumáticos Doublestar para ${nombre.toLowerCase()} en Argentina: líneas ${siglas}. Conocé modelos, medidas disponibles y características.`
        : 'Catálogo completo de neumáticos Doublestar en Argentina.',
      keywords: `neumáticos ${nombre.toLowerCase()}, Doublestar ${nombre.toLowerCase()}, ${siglas}, Doublestar Argentina`,
      path: `/models/${categoria}`,
    });
  }

  private cargarModelos(categoria: string): void {
    this.neumaticosSvc.getModelosJson().subscribe({
      next: data => {
        this.modelos = data.filter(item => item.category.toLowerCase() === categoria);
        this.cdr.markForCheck();
      },
      error: error => console.error('Error al cargar modelos', error)
    });
  }
}