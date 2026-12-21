import { ChangeDetectionStrategy, Component, inject, OnInit } from '@angular/core';
import { SeoService } from '../../services/seo.service';
import { whatsappUrl } from '../../config/site.config';

// Fuente: garantías oficiales Doublestar de Guerrini Neumáticos
// (PCR_Doublestar_S.pdf: auto y camioneta, 30 días · Doublestar_TBR_S.pdf: transporte, 60 días)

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

  readonly planes = [
    {
      linea: 'Auto, SUV y pick up',
      plazo: '30 días',
      detallePlazo: 'de uso',
      puntos: [
        'Probá el neumático que compraste durante 30 días.',
        'Si no cumple con tus expectativas, lo cambiamos por uno nuevo o te devolvemos la totalidad del dinero.',
      ],
    },
    {
      linea: 'Transporte: camión y ómnibus',
      plazo: '60 días',
      detallePlazo: 'desde la fecha de factura',
      puntos: [
        'Usá el neumático durante 60 días a partir de la fecha de factura de la compra.',
        'Si no responde a tu satisfacción, podés cambiarlo por otro de la misma categoría o, a tu elección, recibir la devolución del dinero en efectivo, contra la devolución del producto usado.',
        'Es complementaria a la garantía de fábrica, que cubre al neumático de cualquier falla técnica.',
      ],
    },
  ];

  ngOnInit(): void {
    this.seo.updateSeoData({
      title: 'Garantía de satisfacción | Neumáticos Doublestar',
      description:
        'Probá tus neumáticos Doublestar: 30 días en auto, SUV y pick up, y 60 días en camión. Si no cumplen tus expectativas, te los cambiamos o te devolvemos el dinero.',
      path: '/garantiadesatisfaccion',
    });
  }
}
