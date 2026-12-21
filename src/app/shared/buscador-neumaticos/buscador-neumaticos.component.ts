import { ChangeDetectionStrategy, Component, computed, inject, OnInit, signal } from '@angular/core';
import { Router } from '@angular/router';
import { Neumatico, slugModelo } from '../../model/neumaticos-model';
import { NeumaticosService } from '../../services/neumaticos.service';

/** Valor que representa "sin perfil" (medidas tipo 205R16LT/C, 11R22.5 o 31x10.50R15LT) */
export const SIN_PERFIL = '-';

/** Una medida del campo `measurement`, interpretada en sus partes */
export interface MedidaParseada {
  original: string; // tal cual figura en el JSON, ej.: "215/70R16LT"
  ancho: string; // "215", "11" o "31x10.50"
  perfil: string; // "70" o SIN_PERFIL
  rodado: string; // "16", "22.5"
}

interface MedidaDeModelo extends MedidaParseada {
  neumatico: Neumatico;
}

export interface Resultado {
  neumatico: Neumatico;
  medidas: string[]; // medidas del modelo que coinciden con la búsqueda
}

/**
 * Interpreta una medida del catálogo. Soporta:
 *  - Métrica: 205/55R16, 245/45ZR18, 215/70R16LT, 265/70R16LT/C, 295/80R22.5
 *  - Sin perfil: 205R16LT/C, 175R13LT/C, 11R22.5, 7.50R16, 12.00R24
 *  - Con índice de carga y velocidad (medidas de la API): 205/55R16 91V, 195/75R16C 107/105R
 *  - Alto perfil (flotación): 31x10.50R15LT, 37x13.50R26LT
 */
export function parseMedida(texto: string): MedidaParseada | null {
  const original = texto.trim();
  const s = original.toUpperCase();

  let m = s.match(/^(\d{3})\/(\d{2})Z?R(\d{2}(?:\.\d)?)/);
  if (m) return { original, ancho: m[1], perfil: m[2], rodado: m[3] };

  m = s.match(/^(\d{2})X(\d{1,2}\.\d{1,2})Z?R(\d{2}(?:\.\d)?)/);
  if (m) return { original, ancho: `${m[1]}x${m[2]}`, perfil: SIN_PERFIL, rodado: m[3] };

  m = s.match(/^(\d{1,3}(?:\.\d{1,2})?)Z?R(\d{2}(?:\.\d)?)/);
  if (m) return { original, ancho: m[1], perfil: SIN_PERFIL, rodado: m[2] };

  return null;
}

/** Orden numérico; anchos en pulgadas (11, 31x10.50) van después de los métricos */
function claveAncho(ancho: string): number {
  const n = parseFloat(ancho);
  return n < 100 ? 1000 + n : n;
}

function ordenarNumerico(valores: Iterable<string>, clave: (v: string) => number = parseFloat): string[] {
  return [...new Set(valores)].sort((a, b) => clave(a) - clave(b));
}

@Component({
  selector: 'app-buscador-neumaticos',
  imports: [],
  templateUrl: './buscador-neumaticos.component.html',
  styleUrl: './buscador-neumaticos.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class BuscadorNeumaticosComponent implements OnInit {
  private neumaticosService = inject(NeumaticosService);
  private router = inject(Router);

  readonly SIN_PERFIL = SIN_PERFIL;

  // Estado de la UI
  readonly isExpanded = signal(false);
  readonly hasSearched = signal(false);

  // Selección del usuario (señales: así las listas dependientes se recalculan solas)
  readonly ancho = signal('');
  readonly perfil = signal('');
  readonly rodado = signal('');

  private readonly catalogo = signal<Neumatico[]>([]);
  readonly resultados = signal<Resultado[]>([]);

  /** Todas las medidas del catálogo, interpretadas una sola vez */
  private readonly medidas = computed<MedidaDeModelo[]>(() =>
    this.catalogo().flatMap((neumatico) =>
      (neumatico.measurement ?? '')
        .split(',')
        .map(parseMedida)
        .filter((m): m is MedidaParseada => m !== null)
        .map((m) => ({ ...m, neumatico })),
    ),
  );

  // Opciones de cada selector: solo combinaciones que existen en el catálogo
  readonly listaAnchos = computed(() => ordenarNumerico(this.medidas().map((m) => m.ancho), claveAncho));

  readonly listaPerfiles = computed(() =>
    ordenarNumerico(
      this.medidas()
        .filter((m) => m.ancho === this.ancho())
        .map((m) => m.perfil),
      (p) => (p === SIN_PERFIL ? Number.MAX_SAFE_INTEGER : parseFloat(p)),
    ),
  );

  readonly listaRodados = computed(() =>
    ordenarNumerico(
      this.medidas()
        .filter((m) => m.ancho === this.ancho() && m.perfil === this.perfil())
        .map((m) => m.rodado),
    ),
  );

  /** Medida seleccionada en formato legible, ej.: "205/55 R16" o "205 R16" */
  readonly medidaSeleccionada = computed(() => {
    const perfil = this.perfil() === SIN_PERFIL ? '' : `/${this.perfil()}`;
    return `${this.ancho()}${perfil} R${this.rodado()}`;
  });

  ngOnInit(): void {
    this.neumaticosService.getModelosJson().subscribe({
      next: (data) => this.catalogo.set(data),
      error: (err) => console.error('Error cargando el catálogo de neumáticos:', err),
    });
  }

  onAnchoChange(valor: string): void {
    this.ancho.set(valor);
    this.hasSearched.set(false);
    // Si hay una sola opción posible, se completa sola
    const perfiles = this.listaPerfiles();
    this.onPerfilChange(perfiles.length === 1 ? perfiles[0] : '');
  }

  onPerfilChange(valor: string): void {
    this.perfil.set(valor);
    this.hasSearched.set(false);
    const rodados = this.listaRodados();
    this.rodado.set(valor && rodados.length === 1 ? rodados[0] : '');
  }

  onRodadoChange(valor: string): void {
    this.rodado.set(valor);
    this.hasSearched.set(false);
  }

  onSearch(): void {
    const ancho = this.ancho();
    const perfil = this.perfil();
    const rodado = this.rodado();
    if (!ancho || !perfil || !rodado) return;

    const porModelo = new Map<string, Resultado>();
    for (const m of this.medidas()) {
      if (m.ancho !== ancho || m.perfil !== perfil || m.rodado !== rodado) continue;
      const r = porModelo.get(m.neumatico.modelo) ?? { neumatico: m.neumatico, medidas: [] };
      if (!r.medidas.includes(m.original)) r.medidas.push(m.original);
      porModelo.set(m.neumatico.modelo, r);
    }

    this.resultados.set([...porModelo.values()]);
    this.hasSearched.set(true);
    // Se cierra el panel: si queda abierto tapa los resultados
    this.isExpanded.set(false);
  }

  /** Abre o cierra el panel conservando la medida elegida */
  toggleExpand(): void {
    this.isExpanded.update((v) => !v);
  }

  /** Borra la búsqueda y cierra el panel */
  limpiar(): void {
    this.isExpanded.set(false);
    this.hasSearched.set(false);
    this.resultados.set([]);
    this.ancho.set('');
    this.perfil.set('');
    this.rodado.set('');
  }

  verDetalle(tire: Neumatico): void {
    this.router.navigate(['/models', tire.category.toLowerCase(), 'model', slugModelo(tire.modelo)]);
  }
}
