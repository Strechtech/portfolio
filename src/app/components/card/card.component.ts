import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

export interface CardConfig {
  image?: string;
  title: string;
  description: string;
  tags: string[];
}

@Component({
  selector: 'app-card',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div [class]="getCardClass()">
      <!-- Imagen ARRIBA (opcional) -->
      @if (config.image) {
        <div class="relative mb-0 h-48 w-full overflow-hidden rounded-t-[12px] bg-surface-container -mx-5 -mt-5 mb-5">
          <img [src]="config.image" [alt]="config.title" class="h-full w-full object-cover hover:scale-105 transition-transform duration-300">
        </div>
      }

      <!-- Contenido -->
      <div class="flex-1 flex flex-col">
        <!-- Título -->
        <h3 class="font-redHatText text-lg font-bold text-primary mb-3 leading-snug">
          {{ config.title }}
        </h3>

        <!-- Descripción -->
        <p class="font-radioCanada text-sm text-outline mb-4 flex-1 line-clamp-3 leading-relaxed font-medium">
          {{ config.description }}
        </p>

        <!-- Stack técnico (separado y destacado) -->
        <div class="pt-4 border-t border-outline-variant">
          <p class="font-radioCanada text-xs uppercase tracking-widest text-outline mb-3 font-semibold">Stack</p>
          <div class="flex flex-wrap gap-2">
            @for (tag of config.tags; track tag) {
              <span class="font-firaCode text-xs font-medium px-2.5 py-1 rounded-full bg-primary text-white hover:bg-primary-container transition-colors">
                {{ tag }}
              </span>
            }
          </div>
        </div>
      </div>
    </div>
  `,
})
export class CardComponent {
  @Input() config!: CardConfig;

  getCardClass(): string {
    return 'flex flex-col rounded-[12px] border border-outline-variant bg-surface-container shadow-sm hover:shadow-md hover:border-primary transition-all duration-300 overflow-hidden';
  }
}
