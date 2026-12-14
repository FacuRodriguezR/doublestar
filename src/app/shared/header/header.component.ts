import { Location } from '@angular/common';
import { ChangeDetectionStrategy, Component, HostListener, inject, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { whatsappUrl } from '../../config/site.config';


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
