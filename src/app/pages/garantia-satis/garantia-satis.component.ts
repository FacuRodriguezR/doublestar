import { ChangeDetectionStrategy, Component, inject, OnInit } from '@angular/core';
import { SeoService } from '../../services/seo.service';
import { whatsappUrl } from '../../config/site.config';

// Fuente: https://www.redautoshop.com.ar/garantias (Garantía de satisfacción – 30 días de uso)
// En RedAutoshop figura para Kumho, Triangle y Firemax; Guerrini confirmó que también cubre Doublestar.

@Component({
  selector: 'app-garantia-satis',
  imports: [],
  templateUrl: './garantia-satis.component.html',
  styleUrl: './garantia-satis.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class GarantiaSatisComponent implements OnInit {
  private seo = inject(SeoService);

  readonly whatsapp = whatsappUrl('Hola, quiero consultar por la garantía de satisfacción Doublestar.');


  readonly destacados = [
    { valor: '30 días', detalle: 'corridos desde la fecha de compra' },
    { valor: '< 1.000 km', detalle: 'de uso comprobable' },
    { valor: '> 7 mm', detalle: 'de profundidad de dibujo' },
    { valor: 'Cambio o reembolso', detalle: 'neumático nuevo del mismo modelo o devolución del dinero' },
  ];

  readonly condiciones = [
    'El reclamo debe realizarse dentro de los 30 días corridos desde la fecha de compra, presentando la factura original.',
    'El neumático debe tener menos de 1.000 km de uso comprobable.',
    'El producto debe conservar una profundidad de dibujo mayor a 7 mm y no presentar daños físicos visibles, reparaciones o señales de mal uso.',
    'El cliente puede optar entre el cambio por un neumático nuevo del mismo modelo o el reembolso del dinero abonado.',
    'La garantía solo aplica para uso particular, quedando excluido el uso comercial o deportivo.',
  ];

  readonly exclusiones = [
    'Neumáticos que presenten daños, cortes, pinchazos o reparaciones.',
    'Neumáticos con desgaste irregular o uso exigido, como cargas excesivas, presiones inadecuadas o mala alineación.',
    'Reclamos fuera del plazo de 30 días desde la compra.',
    'Neumáticos utilizados para competencias, actividades comerciales intensivas o terrenos no convencionales.',
    'Clientes que no presenten la factura de compra original.',
  ];

  ngOnInit(): void {
    this.seo.updateSeoData({
      title: 'Garantía de satisfacción | Neumáticos Doublestar',
      description:
        'Probá tus neumáticos durante 30 días. Si no cumplen tus expectativas, te los cambiamos o te devolvemos el dinero. Conocé las condiciones.',
      path: '/garantiadesatisfaccion',
    });
  }
}
