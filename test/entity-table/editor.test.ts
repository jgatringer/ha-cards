import { describe, expect, it } from 'vitest';
import '../../src/entity-table/entity-table-card';
import type { EntityTableCardEditor } from '../../src/entity-table/entity-table-card-editor';
import type { TableConfig } from '../../src/entity-table/types';

const config: TableConfig = {
  type: 'custom:graphic-entity-table-card',
  columns: [{ name: 'Name' }, { name: 'Wert' }],
  rows: [{ cells: ['SoC', { entity: 'sensor.soc' }] }, { separator: true }],
};

async function editor(): Promise<{ element: EntityTableCardEditor; events: TableConfig[] }> {
  const element = document.createElement('graphic-entity-table-card-editor') as EntityTableCardEditor;
  element.hass = { states: {}, locale: { language: 'de' } } as never;
  element.setConfig(config);
  const events: TableConfig[] = [];
  element.addEventListener('config-changed', (event) => events.push((event as CustomEvent).detail.config));
  document.body.appendChild(element);
  await element.updateComplete;
  return { element, events };
}

const root = (element: EntityTableCardEditor): ShadowRoot => element.shadowRoot as ShadowRoot;

describe('Editor der Tabelle', () => {
  it('liefert die Karte als Editor', () => {
    const card = customElements.get('graphic-entity-table-card') as unknown as { getConfigElement: () => HTMLElement };
    expect(card.getConfigElement().tagName).toBe('GRAPHIC-ENTITY-TABLE-CARD-EDITOR');
  });

  it('zeigt Spalten und Zeilen als Raster', async () => {
    const { element } = await editor();
    const chips = [...root(element).querySelectorAll('.chip')].map((chip) => chip.textContent?.trim());
    expect(chips).toEqual(['Name', 'Wert']);
    const cells = [...root(element).querySelectorAll('td.cell')].map((cell) => cell.textContent?.trim());
    expect(cells).toEqual(['SoC', 'soc']);
    expect(root(element).querySelector('td.separator hr')).not.toBeNull();
  });

  it('fügt Spalte und Zeile hinzu', async () => {
    const { element, events } = await editor();
    (root(element).querySelector('.heading button.icon') as HTMLButtonElement).click();
    expect(events[events.length - 1]?.columns).toHaveLength(3);
    await element.updateComplete;
    (root(element).querySelector('.add-row button') as HTMLButtonElement).click();
    expect(events[events.length - 1]?.rows).toHaveLength(3);
    expect(events[events.length - 1]?.rows[2].cells?.[0]).toBe('Neue Zeile');
  });

  it('öffnet beim Klick auf eine Zelle deren Formular und übernimmt Änderungen', async () => {
    const { element, events } = await editor();
    (root(element).querySelectorAll('td.cell')[1] as HTMLElement).click();
    await element.updateComplete;
    const forms = root(element).querySelectorAll('.cell-details ha-form');
    expect(forms.length).toBeGreaterThan(0);
    const form = forms[0] as HTMLElement & { data: Record<string, unknown> };
    expect(form.data.kind).toBe('entity');
    form.dispatchEvent(
      new CustomEvent('value-changed', { detail: { value: { ...form.data, precision: 1, factor: 1000 } }, bubbles: true }),
    );
    expect(events[events.length - 1]?.rows[0].cells?.[1]).toEqual({ entity: 'sensor.soc', precision: 1, factor: 1000 });
  });

  it('löscht eine Zeile über ihre Werkzeugleiste', async () => {
    const { element, events } = await editor();
    (root(element).querySelectorAll('td.rownum')[1] as HTMLElement).click();
    await element.updateComplete;
    const remove = root(element).querySelector('.details button.danger') as HTMLButtonElement;
    remove.click();
    expect(events[events.length - 1]?.rows).toHaveLength(1);
  });
});

describe('Wiederholzeile im Editor', () => {
  it('übernimmt von und bis', async () => {
    const { element, events } = await editor();
    (root(element).querySelectorAll('td.rownum')[0] as HTMLElement).click();
    await element.updateComplete;
    const form = root(element).querySelector('.details ha-form') as HTMLElement;
    form.dispatchEvent(
      new CustomEvent('value-changed', { detail: { value: { row_kind: 'repeat', repeat_from: 1, repeat_to: 16 } }, bubbles: true }),
    );
    expect(events[events.length - 1].rows[0].repeat).toEqual({ from: 1, to: 16 });
  });
});

describe('Sprache des Editors', () => {
  it('zeigt Englisch, wenn Home Assistant englisch ist', async () => {
    const element = document.createElement('graphic-entity-table-card-editor') as EntityTableCardEditor;
    element.hass = { states: {}, locale: { language: 'en' } } as never;
    element.setConfig(config);
    document.body.appendChild(element);
    await element.updateComplete;
    const headings = [...root(element).querySelectorAll('.heading > span:first-child')].map((span) => span.textContent);
    expect(headings).toEqual(['Columns', 'Rows']);
  });

  it('zeigt Deutsch, wenn Home Assistant deutsch ist', async () => {
    const { element } = await editor();
    const headings = [...root(element).querySelectorAll('.heading > span:first-child')].map((span) => span.textContent);
    expect(headings).toEqual(['Spalten', 'Zeilen']);
  });
});
