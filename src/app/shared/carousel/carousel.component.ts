import { ChangeDetectionStrategy, Component, signal, OnInit, OnDestroy, PLATFORM_ID, inject } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';

@Component({
  selector: 'app-carousel',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './carousel.component.html',
  styleUrl: './carousel.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CarouselComponent implements OnInit, OnDestroy {
  private platformId = inject(PLATFORM_ID);

  currentIndex = signal(0);
  remainingSeconds = signal(5);
  progress = signal(0);

  private loopInterval: any;
  private readonly AUTOPLAY_DELAY = 5000; // 5 segundos
  private readonly TICK_RATE = 100; // Actualización cada 100ms para suavidad
  private msElapsed = 0;

  // Modificado para coincidir con las necesidades del nuevo HTML
  slides = [
    {
      badge: 'Diseños tecnológicos',
      titlePart1: 'Impulsando',
      titlePart2: 'la innovación',
      hasVideo: true,
      image: 'assets/images/carousel/cruze 2026- dh03-.png',
      imageMobile: 'assets/images/carousel/cruze 2026- dh03-.png',
    },
    {
      badge: 'Alto Rendimiento',
      titlePart1: 'Potencia en cada',
      titlePart2: 'kilómetro',
      hasVideo: false,
      image: 'assets/images/carousel/camion_carrousel.webp',
      imageMobile: 'assets/images/carousel/camion_carrousel.webp',
    }
  ];

  ngOnInit(): void {
    if (isPlatformBrowser(this.platformId)) {
      this.startAutoplay();
    }
  }

  ngOnDestroy(): void {
    this.stopAutoplay();
  }

  startAutoplay() {
    this.stopAutoplay();
    this.msElapsed = 0;
    this.remainingSeconds.set(Math.ceil(this.AUTOPLAY_DELAY / 1000));
    this.progress.set(0);

    // Un único intervalo controla el progreso y la cuenta regresiva de forma síncrona
    this.loopInterval = setInterval(() => {
      this.msElapsed += this.TICK_RATE;

      // Calcular porcentaje de la barra circular
      const pct = (this.msElapsed / this.AUTOPLAY_DELAY) * 100;
      this.progress.set(pct);

      // Calcular segundos restantes enteros para el visor central del círculo
      const secondsLeft = Math.ceil((this.AUTOPLAY_DELAY - this.msElapsed) / 1000);
      this.remainingSeconds.set(secondsLeft >= 0 ? secondsLeft : 0);

      // Cuando se cumple el tiempo, pasa al siguiente slide
      if (this.msElapsed >= this.AUTOPLAY_DELAY) {
        this.next();
      }
    }, this.TICK_RATE);
  }

  stopAutoplay() {
    if (this.loopInterval) {
      clearInterval(this.loopInterval);
    }
  }

  resetAutoplay() {
    this.startAutoplay();
  }

  next() {
    // Evita errores de división por cero si el arreglo estuviera vacío temporalmente
    if (this.slides.length === 0) return;
    this.currentIndex.update(i => (i + 1) % this.slides.length);
    this.resetAutoplay();
  }

  prev() {
    if (this.slides.length === 0) return;
    this.currentIndex.update(i => (i === 0 ? this.slides.length - 1 : i - 1));
    this.resetAutoplay();
  }

  goTo(index: number) {
    this.currentIndex.set(index);
    this.resetAutoplay();
  }
}