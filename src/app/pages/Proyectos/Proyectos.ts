import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { FaIconComponent } from '@fortawesome/angular-fontawesome';
import { faFolderOpen } from '@fortawesome/free-solid-svg-icons';
import { PROJECTS } from '../../data/portfolio';
import { CardComponent } from '../../components/card/card.component';
import { I18nService } from '../../services/i18n.service';
import { TranslatePipe } from '../../pipes/translate.pipe';

@Component({
  selector: 'app-proyectos',
  imports: [FaIconComponent, CardComponent, TranslatePipe],
  templateUrl: './Proyectos.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Proyectos {
  readonly projects = PROJECTS;
  protected readonly faFolderOpen = faFolderOpen;

  protected readonly filters = signal<string[]>(['Todos']);
  protected readonly activeFilter = signal('Todos');

  protected readonly allFilters = computed(() => {
    const tags = new Set<string>();
    tags.add('Todos');
    this.projects.forEach((p) => p.tags.forEach((t) => tags.add(t)));
    return Array.from(tags);
  });

  protected readonly filteredProjects = computed(() => {
    const active = this.activeFilter();
    if (active === 'Todos') return this.projects;
    return this.projects.filter((p) => p.tags.includes(active));
  });

  constructor(public readonly i18n: I18nService) {}

  protected onFilterChange(filter: string): void {
    this.activeFilter.set(filter);
  }
}
