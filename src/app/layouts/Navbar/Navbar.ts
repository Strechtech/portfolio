import { ChangeDetectionStrategy, Component, computed, signal, effect } from '@angular/core';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { FaIconComponent } from '@fortawesome/angular-fontawesome';
import {
  faBars,
  faCode,
  faMagnifyingGlass,
  faMoon,
  faSun,
} from '@fortawesome/free-solid-svg-icons';
import { SEARCH_INDEX, SearchEntry, SOCIAL_LINKS } from '../../data/portfolio';

@Component({
  selector: 'app-navbar',
  imports: [RouterLink, RouterLinkActive, FaIconComponent],
  templateUrl: './Navbar.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Navbar {
  protected readonly faBars = faBars;
  protected readonly faCode = faCode;
  protected readonly faMagnifyingGlass = faMagnifyingGlass;
  protected readonly faSun = faSun;
  protected readonly faMoon = faMoon;

  protected readonly socials = SOCIAL_LINKS.slice(0, 2);

  protected readonly links = [
    { label: 'Inicio', route: '/' },
    { label: 'Proyectos', route: '/proyectos' },
    { label: 'Skills', route: '/skills' },
    { label: 'Certificaciones', route: '/certificaciones' },
  ];

  protected readonly query = signal('');
  protected readonly darkMode = signal(false);

  protected readonly results = computed<SearchEntry[]>(() => {
    const q = this.query().trim().toLowerCase();
    if (!q) return [];
    return SEARCH_INDEX.filter(
      (e) => e.label.toLowerCase().includes(q) || e.keywords.includes(q)
    ).slice(0, 8);
  });

  constructor(private readonly router: Router) {
    this.initTheme();
    effect(() => {
      this.applyTheme(this.darkMode());
    });
  }

  private initTheme(): void {
    const saved = localStorage.getItem('theme');
    const isDark = saved === 'dark' || (!saved && window.matchMedia('(prefers-color-scheme: dark)').matches);
    this.darkMode.set(isDark);
  }

  private applyTheme(isDark: boolean): void {
    const html = document.documentElement;
    if (isDark) {
      html.setAttribute('data-theme', 'dark');
      localStorage.setItem('theme', 'dark');
    } else {
      html.setAttribute('data-theme', 'light');
      localStorage.setItem('theme', 'light');
    }
  }

  protected toggleTheme(): void {
    this.darkMode.update(v => !v);
  }

  protected onInput(value: string): void {
    this.query.set(value);
  }

  protected go(entry: SearchEntry): void {
    this.query.set('');
    this.router.navigate([entry.route], entry.fragment ? { fragment: entry.fragment } : {});
    (document.activeElement as HTMLElement | null)?.blur();
  }
}