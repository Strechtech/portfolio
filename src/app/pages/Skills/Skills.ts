import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FaIconComponent } from '@fortawesome/angular-fontawesome';
import { faArrowRight, faLayerGroup } from '@fortawesome/free-solid-svg-icons';
import { faGithub } from '@fortawesome/free-brands-svg-icons';
import { SKILL_GROUPS } from '../../data/portfolio';
import { I18nService } from '../../services/i18n.service';
import { TranslatePipe } from '../../pipes/translate.pipe';

@Component({
  selector: 'app-skills',
  imports: [RouterLink, FaIconComponent, TranslatePipe],
  templateUrl: './Skills.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Skills {
  readonly groups = SKILL_GROUPS;
  protected readonly faLayerGroup = faLayerGroup;
  protected readonly faArrowRight = faArrowRight;
  protected readonly faGithub = faGithub;

  constructor(public readonly i18n: I18nService) {}
}
