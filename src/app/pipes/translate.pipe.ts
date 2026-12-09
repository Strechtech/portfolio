import { Pipe, PipeTransform } from '@angular/core';
import { I18nService } from '../services/i18n.service';

@Pipe({
  name: 'translate',
  standalone: true,
  pure: false
})
export class TranslatePipe implements PipeTransform {
  constructor(public i18n: I18nService) {}

  transform(key: string): string {
    this.i18n.language();
    return this.i18n.translate(key);
  }
}
