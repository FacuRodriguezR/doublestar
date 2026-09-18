import { ChangeDetectionStrategy, ChangeDetectorRef, Component, inject, OnInit } from '@angular/core';
import { NeumaticosService } from '../../services/neumaticos.service';
import { ActivatedRoute, RouterLink, RouterLinkActive } from '@angular/router';
import { Neumatico } from '../../model/neumaticos-model';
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
      titulo: 'CAMIONETA',
      descripcionGeneral: 'La línea Double Star para camionetas y SUVs está pensada para resistir mayores cargas y adaptarse a terrenos variados. <b>La estructura reforzada y el diseño de taco garantizan tracción</b> tanto en ciudad como en caminos exigentes, cuidando la integridad del vehículo en todo momento.',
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
    }
  };

  private readonly imagenesPorCategoria: Record<string, string> = {
    'auto': '/assets/images/categorias/ds-auto.png',
    'camioneta': '/assets/images/categorias/ds-camioneta.jpg',
    'utilitario': '/assets/images/categorias/ds-utilitario.jpg'
  };

  ngOnInit(): void {
    this.route.paramMap.subscribe(params => {
      const catParam = params.get('categoria');
      this.categoria = catParam;

      if (catParam) {
        const categoriaNormalizada = catParam.toLowerCase();

        if (this.imagenesPorCategoria[categoriaNormalizada]) {
          this.imagenActual = this.imagenesPorCategoria[categoriaNormalizada];
        }

        this.cargarModelos(categoriaNormalizada);

        this.cdr.markForCheck();
      }
    });

    this.seoService.updateSeoData({
      title: 'Modelos de Neumáticos | Gamas AT, MT, UHP y VAN | Double Star',
      description: 'Explora el catálogo completo de neumáticos Double Star. Encontrá la línea ideal para tu vehículo: todoterreno AT/MT, alto rendimiento UHP y carga VAN.',
      keywords: 'modelos Double Star, neumáticos todoterreno, neumáticos UHP, neumáticos VAN, catálogo de llantas, neumáticos 4x4, Double Star Argentina, llantas de alto rendimiento',
      ogImage: '/assets/images/icons/doublestar.svg'
    });
  }

  private cargarModelos(categoria: string): void {
    this.neumaticosSvc.getModelosJson().subscribe({
      next: data => {
        console.log('data recibida:', data);
        this.modelos = data.filter(item => item.category.toLowerCase() === categoria);
        console.log('modelos filtrados:', this.modelos);
        this.cdr.markForCheck();
      },
      error: error => console.error('Error al cargar modelos', error)
    });
  }
}