import { describe, expect, it } from 'vitest';
import { languageOf, localize, localizeOptional, translations } from '../src/i18n';

describe('translations', () => {
  it('have the same keys and no empty texts in all languages', () => {
    const english = Object.keys(translations.en).sort();
    for (const [language, table] of Object.entries(translations)) {
      expect(Object.keys(table).sort(), language).toEqual(english);
      for (const [key, value] of Object.entries(table)) expect(value.trim(), `${language} ${key}`).not.toBe('');
    }
  });

  it('use the same placeholders in all languages', () => {
    const placeholders = (text: string): string[] => (text.match(/\{\w+\}/g) ?? []).sort();
    for (const key of Object.keys(translations.en) as Array<keyof typeof translations.en>) {
      expect(placeholders(translations.de[key]), key).toEqual(placeholders(translations.en[key]));
    }
  });

  it('takes the language from hass.locale, else hass.language', () => {
    expect(languageOf({ locale: { language: 'de-AT' } })).toBe('de');
    expect(languageOf({ language: 'en-GB' })).toBe('en');
  });

  it('falls back to English for other languages', () => {
    expect(localize({ language: 'fr' }, 'table.rows')).toBe('Rows');
    expect(localize({ language: 'de' }, 'table.rows')).toBe('Zeilen');
  });

  it('fills in placeholders and leaves unknown ones', () => {
    expect(localize({ language: 'de' }, 'table.cell', { row: 3, column: 'BAT 1' })).toBe('Zelle: Zeile 3, BAT 1');
    expect(localize({ language: 'en' }, 'table.helper.entity')).toContain('{nn}');
  });

  it('returns undefined for unknown field names', () => {
    expect(localizeOptional({ language: 'de' }, 'table.field.unbekannt')).toBeUndefined();
    expect(localizeOptional({ language: 'de' }, 'table.field.factor')).toBe('Faktor');
  });
});
