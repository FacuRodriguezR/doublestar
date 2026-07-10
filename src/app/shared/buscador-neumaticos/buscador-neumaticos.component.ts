import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject, signal, computed } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { Neumatico } from '../../model/neumaticos-model';
import { NeumaticosService } from '../../services/neumaticos.service';

interface MedidaEstructurada {
  ancho: string;
  perfil: string;
  rodado: string;
}

@Component({
  selector: 'app-buscador-neumaticos',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './buscador-neumaticos.component.html',
  styleUrl: './buscador-neumaticos.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class BuscadorNeumaticosComponent {
  private neumaticosService = inject(NeumaticosService);
  private router = inject(Router);

  // Estados de la UI
  isExpanded = signal(false);
  hasSearched = signal(false);

  // Datos del catálogo
  allTires = signal<Neumatico[]>([]);
  filteredResults = signal<Neumatico[]>([]);

  // Inputs del usuario (Cambiados a string vacío para los <select>)
  searchCriteria = { width: '', profile: '', rim: '' };

  // Señal con todas las medidas individuales parseadas de manera estructurada
  readonly medidasMapeadas = computed<MedidaEstructurada[]>(() => {
    const lista: MedidaEstructurada[] = [];

    this.allTires().forEach(tire => {
      const sizes = tire.measurement?.split(', ') ?? [];
      sizes.forEach(size => {
        // Regex para capturar los patrones estándar: Ancho/Perfil(R o ZR)Rodado
        // Ejemplos: "215/65R16", "175R14C" (sin perfil), "31x10.50R15 LT"
        const regexEstandar = /^(\d{3})\/(\d{2})(?:Z?R)(\d{2})/i;
        const regexComercial = /^(\d{3})(R)(\d{2})/i; // Ejemplo: 175R14C -> Ancho 175, Perfil 80 (por defecto en van)

        if (regexEstandar.test(size)) {
          const match = size.match(regexEstandar);
          if (match) {
            lista.push({ ancho: match[1], perfil: match[2], rodado: match[3] });
          }
        } else if (regexComercial.test(size)) {
          const match = size.match(regexComercial);
          if (match) {
            lista.push({ ancho: match[1], perfil: '80', rodado: match[3] });
          }
        }
      });
    });
    return lista;
  });

  // Selectores Dinámicos Cascantizados / Filtrados según la selección previa
  readonly listaAnchos = computed<string[]>(() => {
    const anchos = this.medidasMapeadas().map(m => m.ancho);
    return [...new Set(anchos)].sort((a, b) => parseInt(a) - parseInt(b));
  });

  readonly listaPerfiles = computed<string[]>(() => {
    const targetWidth = this.searchCriteria.width;
    const medidas = this.medidasMapeadas();

    const perfiles = targetWidth
      ? medidas.filter(m => m.ancho === targetWidth).map(m => m.perfil)
      : medidas.map(m => m.perfil);

    return [...new Set(perfiles)].sort((a, b) => parseInt(a) - parseInt(b));
  });

  readonly listaRodados = computed<string[]>(() => {
    const targetWidth = this.searchCriteria.width;
    const targetProfile = this.searchCriteria.profile;
    let medidas = this.medidasMapeadas();

    if (targetWidth) {
      medidas = medidas.filter(m => m.ancho === targetWidth);
    }
    if (targetProfile) {
      medidas = medidas.filter(m => m.perfil === targetProfile);
    }

    const rodados = medidas.map(m => m.rodado);
    return [...new Set(rodados)].sort((a, b) => parseInt(a) - parseInt(b));
  });

  ngOnInit() {
    this.neumaticosService.getModelosJson().subscribe({
      next: (data) => this.allTires.set(data),
      error: (err) => console.error('Error cargando JSON:', err)
    });
  }

  // Resetear campos dependientes si cambia el nivel superior
  onAnchoChange() {
    this.searchCriteria.profile = '';
    this.searchCriteria.rim = '';
  }

  onPerfilChange() {
    this.searchCriteria.rim = '';
  }

  onSearch() {
    const { width, profile, rim } = this.searchCriteria;
    if (!width || !profile || !rim) return;

    // Normalización de target: ancho + perfil + rodado (ej: 2156516)
    const target = `${width}${profile}${rim}`;

    const results = this.allTires().filter(tire => {
      const sizes = tire.measurement?.split(', ') ?? [];

      return sizes.some(size => {
        // Manejo de cubiertas utilitarias sin perfil explícito en el string (ej: 175R14C -> 175/80R14)
        if (/^\d{3}R\d{2}/i.test(size) && profile === '80') {
          const cleanSize = size.replace(/[^0-9]/g, ''); // "17514"
          const cleanTarget = `${width}${rim}`; // "17514"
          return cleanSize === cleanTarget;
        }

        const cleanSize = size.replace(/[^0-9]/g, '');
        return cleanSize === target;
      });
    });

    this.filteredResults.set(results);
    this.hasSearched.set(true);
  }

  toggleExpand() {
    this.isExpanded.update(v => !v);
    if (!this.isExpanded()) {
      this.hasSearched.set(false);
      this.filteredResults.set([]);
      this.searchCriteria = { width: '', profile: '', rim: '' };
    }
  }

  verDetalle(tire: Neumatico) {
    const categoria = tire.category.toLowerCase();
    const modeloId = tire.modelo;
    this.router.navigate(['/models', categoria, 'model', modeloId]);
  }
}