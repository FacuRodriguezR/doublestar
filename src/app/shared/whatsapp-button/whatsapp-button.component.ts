import { ChangeDetectionStrategy, Component } from '@angular/core';
import { whatsappUrl } from '../../config/site.config';

@Component({
  selector: 'app-whatsapp-button',
  imports: [],
  templateUrl: './whatsapp-button.component.html',
  styleUrl: './whatsapp-button.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class WhatsappButtonComponent {
  readonly whatsapp = whatsappUrl();
}
