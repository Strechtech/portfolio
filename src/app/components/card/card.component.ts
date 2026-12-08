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
      <!-- Imagen ARRIBA (opcional) -->
      @if (config.image) {
        <div class="mb-0 h-48 w-full overflow-hidden rounded-t-[12px] bg-surface-container -mx-5 -mt-5 mb-5">
          <img [src]="config.image" [alt]="config.title" class="h-full w-full object-cover">
        </div>
      }

      <!-- Contenido -->
      <div class="flex-1 flex flex-col">
        <h3 class="font-redHatText text-lg font-bold text-primary mb-2">
          {{ config.title }}
        </h3>
        <p class="font-radioCanada text-sm text-outline mb-4 flex-1 line-clamp-2">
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

        <!-- Link (opcional) -->
        @if (config.link) {
          <div class="border-t border-outline-variant pt-4 mt-auto">
            <a [href]="config.link" target="_blank" rel="noopener noreferrer"
               class="font-radioCanada text-sm font-medium text-primary hover:text-secondary transition-colors">
              {{ config.linkText || 'Ver más' }} →
            </a>
          </div>
        }
      </div>
    </div>
  `,
})
export class CardComponent {
  @Input() config!: CardConfig;

  getCardClass(): string {
    return 'flex flex-col rounded-[12px] border border-outline-variant bg-surface hover:border-primary transition-all duration-300 overflow-hidden';
  }
}
