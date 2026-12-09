import { Injectable, signal } from '@angular/core';
import { ES_TRANSLATIONS } from '../i18n/es';
import { EN_TRANSLATIONS } from '../i18n/en';

@Injectable({
  providedIn: 'root'
})
export class I18nService {
  readonly language = signal<'en' | 'es'>(this.getInitialLanguage());
  private readonly translationMap = {
    es: ES_TRANSLATIONS,
    en: EN_TRANSLATIONS
  };

  constructor() {
    const saved = localStorage.getItem('language');
    if (saved === 'en' || saved === 'es') {
      this.language.set(saved);
    }
  }

  private getInitialLanguage(): 'en' | 'es' {
    const saved = localStorage.getItem('language') as 'en' | 'es' | null;
    if (saved) return saved;
    const browserLang = navigator.language.split('-')[0];
    return browserLang === 'es' ? 'es' : 'en';
  }

  setLanguage(lang: 'en' | 'es'): void {
    this.language.set(lang);
    localStorage.setItem('language', lang);
  }

  getLanguage(): 'en' | 'es' {
    return this.language();
  }

  get(key: string, defaultValue: string = key): string {
    const keys = key.split('.');
    let value: any = this.translationMap[this.language()];

    for (const k of keys) {
      value = value?.[k];
    }

    return value ?? defaultValue;
  }

  translate(key: string): string {
    return this.get(key);
  }
}
