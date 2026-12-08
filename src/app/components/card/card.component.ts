import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

export interface CardConfig {
  image?: string;
  title: string;
  description: string;
  tags: string[];
  link?: string;
  linkText?: string;
}

@Component({
  selector: 'app-card',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div [class]="getCardClass()">
      <!-- Imagen (opcional) -->
      @if (config.image) {
        <div class="mb-4 h-40 w-full overflow-hidden rounded-lg bg-surface-container">
          <img [src]="config.image" [alt]="config.title" class="h-full w-full object-cover">
        </div>
      }

      <!-- Contenido -->
      <div class="flex-1">
        <h3 class="font-redHatText text-xl font-bold text-primary mb-2">
          {{ config.title }}
        </h3>
        <p class="font-radioCanada text-base text-outline mb-4 line-clamp-3">
          {{ config.description }}
        </p>

        <!-- Tags -->
        <div class="flex flex-wrap gap-2 mb-4">
          @for (tag of config.tags; track tag) {
            <span class="font-firaCode text-xs font-medium px-3 py-1 rounded-full bg-primary-container text-primary">
              {{ tag }}
            </span>
          }
        </div>
      </div>

      <!-- Link (opcional) -->
      @if (config.link) {
        <div class="border-t border-outline-variant pt-4">
          <a [href]="config.link" target="_blank" rel="noopener noreferrer"
             class="font-radioCanada text-sm font-medium text-primary hover:text-secondary transition-colors">
            {{ config.linkText || 'Ver más' }} →
          </a>
        </div>
      }
    </div>
  `,
})
export class CardComponent {
  @Input() config!: CardConfig;

  getCardClass(): string {
    return 'flex flex-col rounded-lg border border-outline-variant bg-surface p-5 shadow-subtle hover:shadow-md transition-all duration-300';
  }
}
