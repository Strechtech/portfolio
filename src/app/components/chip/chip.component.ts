import { Component, Input, Output, EventEmitter } from '@angular/core';

@Component({
  selector: 'app-chip',
  standalone: true,
  template: `
    <button
      [class]="getChipClass()"
      (click)="onSelect()"
      [attr.aria-pressed]="selected"
      type="button">
      {{ label }}
    </button>
  `,
})
export class ChipComponent {
  @Input() label!: string;
  @Input() selected = false;
  @Input() disabled = false;
  @Output() selectedChange = new EventEmitter<boolean>();

  getChipClass(): string {
    const baseClass = 'px-4 py-2 rounded-full font-radioCanada text-sm font-medium transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2';

    if (this.disabled) {
      return `${baseClass} opacity-50 cursor-not-allowed bg-surface-container text-outline`;
    }

    if (this.selected) {
      return `${baseClass} bg-primary text-primary-on hover:bg-[#2817A8] focus:ring-primary`;
    }

    return `${baseClass} border-2 border-outline-variant bg-surface text-primary hover:border-primary hover:bg-primary-container focus:ring-primary`;
  }

  onSelect(): void {
    if (!this.disabled) {
      this.selected = !this.selected;
      this.selectedChange.emit(this.selected);
    }
  }
}
