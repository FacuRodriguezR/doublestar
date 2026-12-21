import { Location } from '@angular/common';
import { ChangeDetectionStrategy, Component, HostListener, inject, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { Router, RouterLink } from '@angular/router';
import { map } from 'rxjs';
import { Neumatico, NOMBRE_CATEGORIA, slugModelo } from '../../model/neumaticos-model';
import { NeumaticosService } from '../../services/neumaticos.service';
import { whatsappUrl } from '../../config/site.config';

interface GrupoModelos {
  categoria: string;
  nombre: string;
  modelos: { nombre: string; slug: string }[];
}

/** Agrupa los modelos por categoría, en el orden de NOMBRE_CATEGORIA */
function agruparPorCategoria(neumaticos: Neumatico[]): GrupoModelos[] {
  return Object.entries(NOMBRE_CATEGORIA)
    .map(([categoria, nombre]) => ({
      categoria,
      nombre,
      modelos: neumaticos
        .filter(n => n.category.toLowerCase() === categoria)
        .map(n => ({ nombre: n.modelo, slug: slugModelo(n.modelo) })),
    }))
    .filter(g => g.modelos.length > 0);
}


@Component({
  selector: 'app-header',
  imports: [RouterLink],
  templateUrl: './header.component.html',
  styleUrl: './header.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HeaderComponent {
  readonly whatsapp = whatsappUrl();
  isMobileMenuOpen = signal(false);
  isModelsMenuOpen = signal(false);
  readonly gruposModelos = toSignal(
    inject(NeumaticosService).getModelosJson().pipe(map(agruparPorCategoria)),
    { initialValue: [] as GrupoModelos[] },
  );
  private cierreModelos?: ReturnType<typeof setTimeout>;
  isScrolled = signal(false);
  private lastScrollTop = 0;
  private location = inject(Location)
  private router = inject(Router)

  @HostListener('window:scroll')
  onScroll() {
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;

    // Si hacemos scroll hacia abajo más de 50px, ocultamos elementos
    if (scrollTop > 50 && scrollTop > this.lastScrollTop) {
      this.isScrolled.set(true);
    }
    // Si hacemos scroll hacia arriba, mostramos elementos
    else if (scrollTop < this.lastScrollTop) {
      this.isScrolled.set(false);
    }

    // Si estamos arriba del todo, aseguramos que todo esté visible
    if (scrollTop <= 10) {
      this.isScrolled.set(false);
    }

    this.lastScrollTop = scrollTop <= 0 ? 0 : scrollTop;
  }


  /** En escritorio el desplegable se abre al pasar el mouse; en mobile, con el botón de la flecha */
  abrirModelosHover() {
    if (!window.matchMedia('(min-width: 768px)').matches) return;
    clearTimeout(this.cierreModelos);
    this.isModelsMenuOpen.set(true);
  }

  cerrarModelosHover() {
    if (!window.matchMedia('(min-width: 768px)').matches) return;
    // Pequeña demora para poder mover el mouse del enlace al panel sin que se cierre
    this.cierreModelos = setTimeout(() => this.isModelsMenuOpen.set(false), 150);
  }

  toggleModelsMenu() {
    this.isModelsMenuOpen.update(value => !value);
  }

  /** Cierra todos los menús al elegir un destino */
  cerrarMenus() {
    clearTimeout(this.cierreModelos);
    this.isModelsMenuOpen.set(false);
    this.isMobileMenuOpen.set(false);
  }

  @HostListener('document:keydown.escape')
  onEscape() {
    this.isModelsMenuOpen.set(false);
  }

  toggleMobileMenu() {
    this.isMobileMenuOpen.update(value => !value);
  }

  goBack() {
    // Verifica si hay historial
    if (window.history.length > 1) {
      this.location.back();
    } else {
      // Si no hay historial, va al home
      this.router.navigate(['/home']);
    }
  }
}
