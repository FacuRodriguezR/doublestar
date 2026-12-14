import { ChangeDetectionStrategy, Component, inject, OnInit } from '@angular/core';
import { SeoService } from '../../services/seo.service';
import { whatsappUrl } from '../../config/site.config';

// Fuente: https://www.redautoshop.com.ar/garantias (Garantía de Kilometraje)

@Component({
  selector: 'app-garantia-km',
  imports: [],
  templateUrl: './garantia-km.component.html',
  styleUrl: './garantia-km.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class GarantiaKmComponent implements OnInit {
  private seo = inject(SeoService);

  readonly whatsapp = whatsappUrl('Hola, quiero hacer una consulta sobre la garantía de kilometraje Doublestar.');

  readonly destacados = [
    { valor: 'Hasta 180.000 km', detalle: 'según la vida útil esperada de cada modelo' },
    { valor: 'Cada 10.000 km', detalle: 'rotación, alineación y balanceo en sucursales AutoShop' },
    { valor: 'Uso particular', detalle: 'vehículos sin sobrecarga ni uso comercial' },
  ];

  readonly condiciones = [
    'Cubre exclusivamente el desgaste prematuro del neumático, verificado a través del índice de desgaste del dibujo (Treadwear), siempre que se haya cumplido con el mantenimiento requerido.',
    'Para que la garantía sea válida, se debe realizar la rotación, alineación y balanceo cada 10.000 km en cualquier sucursal AutoShop, conservando los comprobantes sellados o registrados.',
    'Se debe presentar la factura original junto con los registros de mantenimiento.',
    'Es válida únicamente para uso particular en condiciones normales de conducción (vehículos particulares sin sobrecarga ni uso comercial).',
    'Se respeta el kilometraje garantizado según el modelo y la especificación del neumático adquirido, detallado en el ticket de compra o en el folleto oficial.',
  ];

  readonly exclusiones = [
    'Neumáticos que no hayan recibido el mantenimiento periódico correspondiente, o sin registros que lo validen.',
    'Desgaste irregular por problemas mecánicos, falta de alineación, balanceo o presión inadecuada.',
    'Daños por golpes, cortes, mal uso, conducción agresiva, exceso de carga o velocidad.',
    'Neumáticos con reparaciones previas, mal montaje o signos de manipulación externa.',
    'Uso comercial, deportivo, en caminos no convencionales o fuera de ruta.',
    'Reclamos fuera del período establecido, sin factura o sin documentación que acredite el kilometraje recorrido.',
  ];

  readonly pasos = [
    { titulo: 'Mantené tus registros', texto: 'Guardá la factura y los comprobantes de rotación, alineación y balanceo cada 10.000 km.' },
    { titulo: 'Acercate a una sucursal', texto: 'Llevá el neumático, la factura original y los registros de mantenimiento a una sucursal AutoShop.' },
    { titulo: 'Inspección técnica', texto: 'Se inspecciona el neumático y se verifica el desgaste, el uso y el mantenimiento realizado.' },
  ];

  ngOnInit(): void {
    this.seo.updateSeoData({
      title: 'Garantía de kilometraje | Neumáticos Doublestar',
      description:
        'Garantía de kilometraje de hasta 180.000 km según el modelo. Conocé las condiciones, el mantenimiento requerido y cómo hacer un reclamo.',
      path: '/garantiaporkilometraje',
    });
  }
}
