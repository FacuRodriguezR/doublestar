import { ChangeDetectionStrategy, Component, inject, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SeoService } from '../../services/seo.service';
import { whatsappUrl } from '../../config/site.config';

// Fuente: garantía oficial Doublestar de Guerrini Neumáticos (PCR_Doublestar_Km.pdf)

@Component({
  selector: 'app-garantia-km',
  imports: [RouterLink],
  templateUrl: './garantia-km.component.html',
  styleUrl: './garantia-km.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class GarantiaKmComponent implements OnInit {
  private seo = inject(SeoService);

  readonly whatsapp = whatsappUrl('Hola, quiero hacer una consulta sobre la garantía de kilometraje Doublestar.');

  /** Kilometraje garantizado por diseño, según la garantía oficial */
  readonly kilometrajePorModelo = [
    {
      km: '120.000 km',
      modelos: [{ nombre: 'DSS02', ruta: '/models/camioneta/model/DSS02' }],
    },
    {
      km: '100.000 km',
      modelos: [
        { nombre: 'DH03', ruta: '/models/auto/model/DH03' },
        { nombre: 'DS01', ruta: '/models/camioneta/model/DS01' },
        { nombre: 'DSU02', ruta: '/models/auto/model/DSU02' },
      ],
    },
    {
      km: '80.000 km',
      modelos: [
        { nombre: 'DH05', ruta: '/models/auto/model/DH05' },
        { nombre: 'DU05', ruta: '/models/auto/model/DU05' },
      ],
    },
  ];

  readonly destacados = [
    { valor: 'Hasta 120.000 km', detalle: 'según el diseño del neumático' },
    { valor: 'Cada 10.000 km', detalle: 'rotación, alineación y balanceo en un local autorizado' },
    { valor: 'Uso particular', detalle: 'bajo condiciones normales de conducción' },
  ];

  readonly condiciones = [
    'Cubre exclusivamente el desgaste normal del neumático derivado de su uso, siempre que se hayan cumplido las condiciones de mantenimiento establecidas.',
    'Para que la garantía tenga validez, los neumáticos deben rotarse, alinearse y balancearse cada 10.000 km en un local autorizado, registrando cada servicio en el historial de la garantía.',
    'Es válida únicamente para neumáticos destinados a uso particular, bajo condiciones normales de conducción.',
    'El kilometraje garantizado depende del diseño del neumático, según la tabla de modelos.',
  ];

  readonly exclusiones = [
    'Daños por impactos, golpes, cortes, pinchaduras o roturas accidentales.',
    'Presión de inflado inadecuada o sobrecarga.',
    'Desperfectos mecánicos del vehículo.',
    'Uso indebido o uso comercial.',
    'Cualquier otra causa ajena al desgaste normal del neumático.',
  ];

  readonly pasos = [
    {
      titulo: 'Guardá tu garantía',
      texto: 'Al comprar, el local te entrega la garantía oficial con la medida y el diseño de tus neumáticos y un historial de servicios.',
    },
    {
      titulo: 'Hacé el mantenimiento',
      texto: 'Cada 10.000 km, rotación, alineación y balanceo en un local autorizado. Pedí que registren el servicio con fecha, kilometraje, sello y firma.',
    },
    {
      titulo: 'Acercate al local',
      texto: 'Para hacer un reclamo, presentá los neumáticos y la garantía con el historial de servicios en el local que te la otorgó.',
    },
  ];

  ngOnInit(): void {
    this.seo.updateSeoData({
      title: 'Garantía de kilometraje | Neumáticos Doublestar',
      description:
        'Garantía oficial de kilometraje Doublestar de hasta 120.000 km según el diseño. Conocé los modelos, el mantenimiento requerido y cómo hacer un reclamo.',
      path: '/garantiaporkilometraje',
    });
  }
}
