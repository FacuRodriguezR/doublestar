import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-banner-tipos-neumaticos',
  imports: [RouterLink],
  templateUrl: './banner-tipos-neumaticos.component.html',
  styleUrl: './banner-tipos-neumaticos.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class BannerTiposNeumaticosComponent { }
