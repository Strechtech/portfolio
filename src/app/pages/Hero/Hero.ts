import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FaIconComponent } from '@fortawesome/angular-fontawesome';
import {
  faArrowRight,
  faChalkboardUser,
  faCircle,
  faComments,
  faEnvelope,
  faLayerGroup,
  faBolt,
} from '@fortawesome/free-solid-svg-icons';
import { HERO_STACK, SOCIAL_LINKS } from '../../data/portfolio';
import { I18nService } from '../../services/i18n.service';
import { TranslatePipe } from '../../pipes/translate.pipe';

@Component({
  selector: 'app-hero',
  imports: [RouterLink, FaIconComponent, TranslatePipe],
  templateUrl: './Hero.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Hero {
  constructor(public readonly i18n: I18nService) {}
  // Solo redes (sin email) para la fila social del hero.
  protected readonly socials = SOCIAL_LINKS.filter((s) => s.label !== 'Email');
  protected readonly email = SOCIAL_LINKS.find((s) => s.label === 'Email');

  protected readonly faArrowRight = faArrowRight;
  protected readonly faCircle = faCircle;
  protected readonly faEnvelope = faEnvelope;
  protected readonly faLayerGroup = faLayerGroup;
  protected readonly faBolt = faBolt;
  protected readonly faComments = faComments;
  protected readonly faChalkboardUser = faChalkboardUser;

  // Stack mostrado sobre el avatar: iconos devicon, label visible al hover.
  protected readonly stack = HERO_STACK;

  // Stats dinámicos con traducción
  protected readonly stats = [
    { value: '2+', key: 'hero.stats.experience' },
    { value: '4', key: 'hero.stats.projects' },
    { value: '3', key: 'hero.stats.stackAreas' },
  ];
}
