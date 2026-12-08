import { Component, Input } from '@angular/core';

export type ButtonVariant = 'primary' | 'outlined' | 'tonal';

@Component({
  selector: 'app-button',
  standalone: true,
  template: `
    <button
      [class]="getButtonClass()"
      [type]="type"
      [disabled]="disabled"
      [attr.aria-label]="ariaLabel">
      <ng-content></ng-content>
    </button>
  `,
})
export class ButtonComponent {
  @Input() variant: ButtonVariant = 'primary';
  @Input() type: 'button' | 'submit' | 'reset' = 'button';
  @Input() disabled = false;
  @Input() ariaLabel?: string;

  getButtonClass(): string {
    const baseClass = 'px-6 py-3 rounded-full font-radioCanada font-medium transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-surface';

    const variants = {
      primary: `${baseClass} bg-primary text-white hover:bg-primary-container active:bg-[#2817A8] focus:ring-primary`,
      outlined: `${baseClass} border-2 border-outline-variant text-primary hover:bg-primary hover:text-white hover:border-primary active:bg-[#2817A8]`,
      tonal: `${baseClass} bg-secondary-container text-secondary hover:bg-secondary hover:text-white active:bg-[#004D47] focus:ring-secondary`,
    };

    const disabledClass = this.disabled ? 'opacity-50 cursor-not-allowed pointer-events-none' : '';

    return `${variants[this.variant]} ${disabledClass}`;
  }
}
