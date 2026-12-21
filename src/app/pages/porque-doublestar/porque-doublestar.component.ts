import { ChangeDetectionStrategy, Component, computed, inject, OnInit } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { RouterLink } from '@angular/router';
import { NeumaticosService } from '../../services/neumaticos.service';
import { SeoService } from '../../services/seo.service';

@Component({
  selector: 'app-porque-doublestar',
  imports: [RouterLink],
  templateUrl: './porque-doublestar.component.html',
  styleUrl: './porque-doublestar.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PorqueDoublestarComponent implements OnInit {
  private seo = inject(SeoService);
  private catalogo = toSignal(inject(NeumaticosService).getModelosJson(), { initialValue: [] });

  /** Cifras calculadas desde el catálogo, para que se mantengan al día solas */
  readonly cifras = computed(() => {
    const modelos = this.catalogo();
    const medidas = new Set<string>();
    modelos.forEach((m) =>
      (m.measurement ?? '').split(',').forEach((s) => s.trim() && medidas.add(s.trim())),
    );
    return {
      modelos: modelos.length,
      medidas: medidas.size,
      categorias: new Set(modelos.map((m) => m.category.toLowerCase())).size,
    };
  });

  readonly razones = [
    {
      numero: '01',
      titulo: 'Más de 100 años de experiencia',
      texto: 'Doublestar fabrica neumáticos desde 1921. Un siglo de evolución que se nota en cada compuesto y en cada diseño de banda.',
    },
    {
      numero: '02',
      titulo: 'Fábrica inteligente',
      texto: 'Producción bajo el concepto de Industria 4.0: robótica, trazabilidad y control de calidad automatizado para que cada unidad salga igual que la anterior.',
    },
    {
      numero: '03',
      titulo: 'Una gama para cada vehículo',
      texto: 'Líneas UHP y HP para auto, HT y MT para SUV y pick up, VAN para utilitarios y radiales para camión.',
    },
    {
      numero: '04',
      titulo: 'Seguridad en seco y en mojado',
      texto: 'Diseños con canales de evacuación de agua y compuestos que priorizan el agarre y el frenado.',
    },
    {
      numero: '05',
      titulo: 'Excelente relación precio-calidad',
      texto: 'Tecnología de primer nivel con un costo por kilómetro competitivo, tanto para particulares como para flotas.',
    },
    {
      numero: '06',
      titulo: 'Respaldo oficial en Argentina',
      texto: 'Importado por Guerrini Neumáticos, con stock local, red de distribución y garantía válida en el país.',
    },
  ];

  ngOnInit(): void {
    this.seo.updateSeoData({
      title: '¿Por qué elegir Doublestar? | Neumáticos Doublestar',
      path: '/porqueDoublestar',
      description:
        'Más de 100 años de experiencia, fábrica Industria 4.0, gama completa para auto, SUV/pick up, utilitario y camión, y garantía oficial en Argentina.',
    });
  }
}
