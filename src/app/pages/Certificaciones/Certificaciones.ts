// COMPONENTE ENCARGADO DE MOSTRAR LA LISTA DE CERTIFICACIONES
import { ChangeDetectionStrategy, Component, computed } from '@angular/core';
import { FaIconComponent } from '@fortawesome/angular-fontawesome';
import { faArrowUpRightFromSquare } from '@fortawesome/free-solid-svg-icons';
import { faEnvelope } from '@fortawesome/free-solid-svg-icons';
import { CERT_ICON, CERTIFICATIONS, SOCIAL_LINKS } from '../../data/portfolio';
import { I18nService } from '../../services/i18n.service';
import { TranslatePipe } from '../../pipes/translate.pipe';

@Component({
  selector: 'app-certificaciones',
  imports: [FaIconComponent, TranslatePipe],
  templateUrl: './Certificaciones.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Certificaciones {
  readonly certs = CERTIFICATIONS;
  protected readonly certIcon = CERT_ICON;
  protected readonly faArrowUpRightFromSquare = faArrowUpRightFromSquare;
  protected readonly faEnvelope = faEnvelope;
  protected readonly currentYear = new Date().getFullYear();

  // Estadísticas calculadas
  protected readonly uniqueIssuers = new Set(this.certs.map((c) => c.issuer)).size;
  protected readonly yearsOfTraining = this.currentYear - Math.min(...this.certs.map((c) => parseInt(c.year)));

  // Email para el CTA de contacto (cierre del flujo).
  protected readonly contactUrl = SOCIAL_LINKS.find((s) => s.label === 'Email')?.url ?? '#';

  constructor(public readonly i18n: I18nService) {}
}
