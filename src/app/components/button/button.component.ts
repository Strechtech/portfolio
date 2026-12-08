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
    const baseClass = 'px-6 py-3 rounded-lg font-radioCanada font-medium transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2';

    const variants = {
      primary: `${baseClass} bg-primary text-primary-on hover:bg-[#2817A8] active:bg-[#1f1080] focus:ring-primary`,
      outlined: `${baseClass} border-2 border-outline text-primary hover:bg-primary hover:text-primary-on hover:border-primary active:bg-[#2817A8]`,
      tonal: `${baseClass} bg-primary-container text-primary hover:bg-primary hover:text-primary-on active:bg-[#2817A8]`,
    };

    const disabledClass = this.disabled ? 'opacity-50 cursor-not-allowed' : '';

    return `${variants[this.variant]} ${disabledClass}`;
  }
}
