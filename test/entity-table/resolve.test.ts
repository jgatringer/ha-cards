import { describe, expect, it } from 'vitest';
import { expandRows, formatValue, resolveTable, validateConfig } from '../../src/entity-table/resolve';
import type { Hass, TableConfig } from '../../src/entity-table/types';

function hass(states: Record<string, string | [string, Record<string, unknown>]>): Hass {
  const result: Hass = { states: {}, locale: { language: 'de' } };
  for (const [id, value] of Object.entries(states)) {
    const [state, attributes] = Array.isArray(value) ? value : [value, {}];
    result.states[id] = { entity_id: id, state, attributes };
  }
  return result;
}

describe('expandRows', () => {
  it('ersetzt {n} und {nn} in allen Texten der Wiederholzeile', () => {
    const rows = expandRows([
      { repeat: { from: 9, to: 10 }, cells: ['Zelle {n}', { entity: 'sensor.zelle_{nn}', unit: 'mV' }] },
    ]);
    expect(rows).toHaveLength(2);
    expect(rows[0].row.cells).toEqual(['Zelle 9', { entity: 'sensor.zelle_09', unit: 'mV' }]);
    expect(rows[1].row.cells).toEqual(['Zelle 10', { entity: 'sensor.zelle_10', unit: 'mV' }]);
    expect(rows[0].group).toBe(rows[1].group);
  });

  it('gibt normalen Zeilen keine Gruppe', () => {
    const rows = expandRows([{ cells: ['a'] }, { separator: true }]);
    expect(rows.map((r) => r.group)).toEqual([undefined, undefined]);
  });
});

describe('formatValue', () => {
  it('rechnet mit Faktor, rundet und formatiert nach Sprache', () => {
    const h = hass({ 'sensor.u': ['3.4371', { unit_of_measurement: 'V' }] });
    expect(formatValue({ entity: 'sensor.u', factor: 1000, precision: 0, unit: 'mV' }, h)).toMatchObject({
      text: '3437',
      unit: 'mV',
      numeric: 3437,
    });
    expect(formatValue({ entity: 'sensor.u', precision: 2 }, h)).toMatchObject({ text: '3,44', unit: 'V' });
  });

  it('übernimmt die Einheit der Entität nur ohne Faktor', () => {
    const h = hass({ 'sensor.u': ['3.4', { unit_of_measurement: 'V' }] });
    expect(formatValue({ entity: 'sensor.u', factor: 1000 }, h).unit).toBe('');
    expect(formatValue({ entity: 'sensor.u', unit: null }, h).unit).toBe('');
  });

  it('zeigt fehlende und nicht verfügbare Werte als Strich', () => {
    const h = hass({ 'sensor.x': 'unavailable' });
    expect(formatValue({ entity: 'sensor.x' }, h).text).toBe('–');
    expect(formatValue({ entity: 'sensor.fehlt' }, h).text).toBe('–');
  });

  it('wendet Farbregeln auf den Wert nach dem Faktor an, erste Regel gewinnt', () => {
    const h = hass({ 'sensor.d': '0.31' });
    const spec = { entity: 'sensor.d', factor: 1000, precision: 0, colors: [{ from: 300, color: 'red' }, { from: 0, color: 'green' }] };
    expect(formatValue(spec, h).color).toBe('red');
    expect(formatValue({ ...spec, colors: [{ from: 0, to: 300, color: 'green' }] }, h).color).toBeUndefined();
  });

  it('übersetzt Zustände mit state_map und kann die Zellfarbe aufheben', () => {
    const h = hass({ 'sensor.fehler': '', 'binary_sensor.laden': 'off' });
    const fehler = { entity: 'sensor.fehler', color: 'red', state_map: { '': { text: 'keine', color: null } } };
    expect(formatValue(fehler, h)).toMatchObject({ text: 'keine', color: undefined });
    const laden = { entity: 'binary_sensor.laden', state_map: { on: 'ein', off: { text: 'aus', color: 'red' } } };
    expect(formatValue(laden, h)).toMatchObject({ text: 'aus', color: 'red' });
  });

  it('liest ein Attribut statt des Zustands', () => {
    const h = hass({ 'climate.x': ['heat', { current_temperature: 21.46 }] });
    expect(formatValue({ entity: 'climate.x', attribute: 'current_temperature', precision: 1 }, h)).toMatchObject({
      text: '21,5',
      unit: '',
    });
  });

  it('nimmt den friendly_name als Tooltip', () => {
    const h = hass({ 'sensor.a': ['1', { friendly_name: 'Pack 1 SoC' }] });
    expect(formatValue({ entity: 'sensor.a' }, h).title).toBe('Pack 1 SoC');
  });
});

describe('resolveTable', () => {
  const base: TableConfig = {
    type: 'custom:graphic-entity-table-card',
    columns: [{ name: 'Wert' }, { align: 'right' }, { align: 'right' }],
    rows: [],
  };

  it('setzt Text-, Entitäts- und Mehrfachzellen zusammen', () => {
    const h = hass({
      'sensor.t1': ['20.4', { unit_of_measurement: '°C' }],
      'sensor.t2': ['21.6', { unit_of_measurement: '°C' }],
      'sensor.soc': ['99', { unit_of_measurement: '%' }],
    });
    const rows = resolveTable(
      {
        ...base,
        rows: [{ cells: ['Temp', { entities: ['sensor.t1', 'sensor.t2'], precision: 0 }, { entity: 'sensor.soc' }] }],
      },
      h,
    );
    expect(rows[0].kind).toBe('cells');
    if (rows[0].kind !== 'cells') return;
    const [label, temps, soc] = rows[0].cells;
    expect(label.parts).toEqual([{ text: 'Temp' }]);
    expect(label.align).toBe('left');
    expect(temps.parts.map((p) => p.text)).toEqual(['20', '22']);
    expect(temps.parts.map((p) => p.entity)).toEqual(['sensor.t1', 'sensor.t2']);
    expect(temps.separator).toBe('/');
    expect(temps.suffix).toBe('°C');
    expect(temps.align).toBe('right');
    expect(soc.parts[0]).toMatchObject({ text: '99', entity: 'sensor.soc' });
    expect(soc.suffix).toBe('%');
  });

  it('färbt in Wiederholzeilen Höchst- und Tiefstwert je Spalte', () => {
    const h = hass({ 'sensor.z_01': '3.40', 'sensor.z_02': '3.35', 'sensor.z_03': '3.44' });
    const rows = resolveTable(
      {
        ...base,
        rows: [
          {
            repeat: { from: 1, to: 3 },
            cells: ['Z{n}', { entity: 'sensor.z_{nn}', factor: 1000, precision: 0, unit: 'mV', highlight: { max: 'red', min: 'blue' } }],
          },
        ],
      },
      h,
    );
    const colors = rows.map((r) => (r.kind === 'cells' ? r.cells[1].parts[0].color : 'x'));
    expect(colors).toEqual([undefined, 'blue', 'red']);
  });

  it('markiert nichts, wenn alle Werte gleich sind', () => {
    const h = hass({ 'sensor.z_01': '3.4', 'sensor.z_02': '3.4' });
    const rows = resolveTable(
      {
        ...base,
        rows: [{ repeat: { from: 1, to: 2 }, cells: ['Z', { entity: 'sensor.z_{nn}', highlight: { max: 'red', min: 'blue' } }] }],
      },
      h,
    );
    expect(rows.map((r) => (r.kind === 'cells' ? r.cells[1].parts[0].color : 'x'))).toEqual([undefined, undefined]);
  });

  it('übernimmt defaults der Karte als Vorgabe für alle Werte', () => {
    const h = hass({ 'sensor.a': '1.234' });
    const rows = resolveTable({ ...base, defaults: { precision: 1 }, rows: [{ cells: ['a', 'sensor.a'] }] }, h);
    // Ein String mit Punkt und bekannter Domäne bleibt Text: Entitäten werden ausdrücklich mit entity: angegeben
    expect(rows[0].kind === 'cells' && rows[0].cells[1].parts[0]).toEqual({ text: 'sensor.a' });
    const rows2 = resolveTable({ ...base, defaults: { precision: 1 }, rows: [{ cells: ['a', { entity: 'sensor.a' }] }] }, h);
    expect(rows2[0].kind === 'cells' && rows2[0].cells[1].parts[0].text).toBe('1,2');
  });

  it('gibt Trennzeilen über die volle Breite aus', () => {
    expect(resolveTable({ ...base, rows: [{ separator: true }] }, hass({}))).toEqual([{ kind: 'separator', colspan: 3 }]);
  });
});

describe('validateConfig', () => {
  it('verlangt Spalten und Zeilen', () => {
    expect(() => validateConfig({ type: 'x' } as unknown as TableConfig)).toThrow(/columns/);
    expect(() => validateConfig({ type: 'x', columns: [{}] } as unknown as TableConfig)).toThrow(/rows/);
  });

  it('meldet Zeilen mit mehr Zellen als Spalten', () => {
    expect(() => validateConfig({ type: 'x', columns: [{}], rows: [{ cells: ['a', 'b'] }] })).toThrow(/Zeile 1/);
  });

  it('meldet ungültige Wiederholbereiche', () => {
    expect(() => validateConfig({ type: 'x', columns: [{}], rows: [{ repeat: { from: 5, to: 1 }, cells: ['a'] }] })).toThrow(/repeat/);
  });
});
