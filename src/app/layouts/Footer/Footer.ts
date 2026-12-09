import { ChangeDetectionStrategy, Component, computed } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FaIconComponent } from '@fortawesome/angular-fontawesome';
import { faCode } from '@fortawesome/free-solid-svg-icons';
import { SOCIAL_LINKS } from '../../data/portfolio';
import { I18nService } from '../../services/i18n.service';
import { TranslatePipe } from '../../pipes/translate.pipe';

@Component({
  selector: 'app-footer',
  imports: [RouterLink, FaIconComponent, TranslatePipe],
  templateUrl: './Footer.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Footer {
  protected readonly faCode = faCode;
  protected readonly socials = SOCIAL_LINKS;
  protected readonly year = new Date().getFullYear();

  protected readonly links = computed(() => [
    { label: this.i18n.translate('navbar.inicio'), route: '/' },
    { label: this.i18n.translate('navbar.proyectos'), route: '/proyectos' },
    { label: this.i18n.translate('navbar.skills'), route: '/skills' },
    { label: this.i18n.translate('navbar.certificaciones'), route: '/certificaciones' },
  ]);

  constructor(public readonly i18n: I18nService) {}
}
