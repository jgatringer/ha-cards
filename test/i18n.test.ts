import { describe, expect, it } from 'vitest';
import { languageOf, localize, localizeOptional, translations } from '../src/i18n';

describe('Übersetzungen', () => {
  it('haben in allen Sprachen dieselben Schlüssel und keine leeren Texte', () => {
    const english = Object.keys(translations.en).sort();
    for (const [language, table] of Object.entries(translations)) {
      expect(Object.keys(table).sort(), language).toEqual(english);
      for (const [key, value] of Object.entries(table)) expect(value.trim(), `${language} ${key}`).not.toBe('');
    }
  });

  it('nutzen dieselben Platzhalter in allen Sprachen', () => {
    const placeholders = (text: string): string[] => (text.match(/\{\w+\}/g) ?? []).sort();
    for (const key of Object.keys(translations.en) as Array<keyof typeof translations.en>) {
      expect(placeholders(translations.de[key]), key).toEqual(placeholders(translations.en[key]));
    }
  });

  it('nimmt die Sprache aus hass.locale, sonst hass.language', () => {
    expect(languageOf({ locale: { language: 'de-AT' } })).toBe('de');
    expect(languageOf({ language: 'en-GB' })).toBe('en');
  });

  it('fällt bei fremden Sprachen auf Englisch zurück', () => {
    expect(localize({ language: 'fr' }, 'table.rows')).toBe('Rows');
    expect(localize({ language: 'de' }, 'table.rows')).toBe('Zeilen');
  });

  it('setzt Platzhalter ein und lässt unbekannte stehen', () => {
    expect(localize({ language: 'de' }, 'table.cell', { row: 3, column: 'BAT 1' })).toBe('Zelle: Zeile 3, BAT 1');
    expect(localize({ language: 'en' }, 'table.helper.entity')).toContain('{nn}');
  });

  it('liefert für unbekannte Feldnamen undefined', () => {
    expect(localizeOptional({ language: 'de' }, 'table.field.unbekannt')).toBeUndefined();
    expect(localizeOptional({ language: 'de' }, 'table.field.factor')).toBe('Faktor');
  });
});
