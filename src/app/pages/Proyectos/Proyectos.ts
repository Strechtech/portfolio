import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FaIconComponent } from '@fortawesome/angular-fontawesome';
import { faArrowUpRightFromSquare, faFolderOpen } from '@fortawesome/free-solid-svg-icons';
import { faGithub } from '@fortawesome/free-brands-svg-icons';
import { PROJECTS } from '../../data/portfolio';
import { ChipComponent } from '../../components/chip/chip.component';
import { CardComponent } from '../../components/card/card.component';

@Component({
  selector: 'app-proyectos',
  imports: [RouterLink, FaIconComponent, ChipComponent, CardComponent],
  templateUrl: './Proyectos.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Proyectos {
  readonly projects = PROJECTS;
  protected readonly faArrowUpRightFromSquare = faArrowUpRightFromSquare;
  protected readonly faGithub = faGithub;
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

  protected onFilterChange(filter: string): void {
    this.activeFilter.set(filter);
  }
}
