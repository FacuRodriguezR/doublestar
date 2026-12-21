import { Component, signal, computed, inject, OnInit } from '@angular/core';
import { SeoService } from '../../services/seo.service';

interface FAQ {
  id: number;
  titulo: string;
  categoria: string;
  icono: string;
  respuesta: string;
}

@Component({
  selector: 'app-faqs',
  standalone: true,
  templateUrl: './faqs.component.html',
})
export class FaqsComponent implements OnInit {
  private seo = inject(SeoService);

  // Datos reactivos
  faqs = signal<FAQ[]>([
    {
      "id": 1,
      "titulo": "¿Cómo leo el flanco del neumático?",
      "categoria": "Neumáticos",
      "icono": "/assets/images/icons/info_lateral.svg",
      "respuesta": "<p>Saber leer las inscripciones le permitirá entender mejor el desempeño. Ejemplo: <b>185/70R14 88S</b></p><ul><li><b>185:</b> Ancho de sección (mm)</li><li><b>70:</b> Relación de aspecto</li><li><b>R:</b> Construcción radial</li><li><b>14:</b> Diámetro del aro (pulgadas)</li><li><b>88S:</b> Índice de carga e índice de velocidad</li></ul>"
    },
    {
      "id": 2,
      "titulo": "¿Cómo sé la antigüedad de mis neumáticos?",
      "categoria": "Neumáticos",
      "icono": "/assets/images/icons/info_lateral.svg",
      "respuesta": "<p>Busca el número <b>DOT</b> en el flanco. Los neumáticos post-2000 tienen 4 dígitos al final:</p><ul><li>Los primeros 2 dígitos son la <b>semana</b> de producción.</li><li>Los últimos 2 dígitos son el <b>año</b>.</li></ul><p>Ejemplo: <i>3500</i> indica semana 35 del año 2000.</p>"
    },
    {
      "id": 3,
      "titulo": "¿Cuánta carga puede soportar?",
      "categoria": "Neumáticos",
      "icono": "/assets/images/icons/info_lateral.svg",
      "respuesta": "<p>Nunca exceda los límites de carga estampados en el flanco ni el límite máximo del eje del vehículo. La sobrecarga genera calor excesivo y podría ocasionar la rotura del neumático.</p>"
    },
    {
      "id": 4,
      "titulo": "Diseño direccional vs. asimétrico",
      "categoria": "Neumáticos",
      "icono": "/assets/images/icons/info_lateral.svg",
      "respuesta": "<p><b>Direccionales:</b> Deben girar en el sentido de las flechas del flanco. Se rotan de adelante hacia atrás.</p><p><b>Asimétricos:</b> Exigen mantener la posición izquierda/derecha. Las inscripciones identifican el lateral del vehículo.</p>"
    },
    {
      "id": 5,
      "titulo": "¿Qué es el índice de velocidad?",
      "categoria": "Neumáticos",
      "icono": "/assets/images/icons/info_lateral.svg",
      "respuesta": "<p>Indica la categoría de velocidad máxima que el neumático puede soportar con carga. Se simboliza con una letra (de la A a la Z) y varía desde 5 km/h hasta más de 300 km/h.</p>"
    },
    {
      "id": 6,
      "titulo": "¿Se pueden mezclar neumáticos?",
      "categoria": "Neumáticos",
      "icono": "/assets/images/icons/info_lateral.svg",
      "respuesta": "<p>Se recomienda que todos sean de igual tamaño, construcción (radial/no radial) e índice. <b>Nunca mezcle radiales con diagonales en el mismo eje</b>, ya que afecta la estabilidad del vehículo.</p>"
    },
    // ... tus otros datos
  ]);

  ngOnInit(): void {
    this.seo.updateSeoData({
      title: 'Preguntas frecuentes | Neumáticos Doublestar',
      description:
        'Cómo leer el flanco, la antigüedad, la carga y el índice de velocidad de tus neumáticos. Respuestas a las dudas más comunes.',
      path: '/faqs',
      jsonLd: {
        '@type': 'FAQPage',
        mainEntity: this.faqs().map((f) => ({
          '@type': 'Question',
          name: f.titulo,
          acceptedAnswer: {
            '@type': 'Answer',
            // Texto plano: se quitan las etiquetas HTML de la respuesta
            text: f.respuesta.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim(),
          },
        })),
      },
    });
  }

  // UI State
  isModalOpen = signal(false);
  selectedFaq = signal<FAQ | null>(null);

  // Derivados
  categorias = computed(() => [...new Set(this.faqs().map(f => f.categoria))]);

  getFaqsPorCategoria(cat: string) {
    return this.faqs().filter(f => f.categoria === cat);
  }

  openDialog(faq: FAQ) {
    this.selectedFaq.set(faq);
    this.isModalOpen.set(true);
    // Bloqueamos el scroll del body al abrir
    document.body.style.overflow = 'hidden';
  }

  closeDialog() {
    this.isModalOpen.set(false);
    this.selectedFaq.set(null);
    document.body.style.overflow = 'auto';
  }
}