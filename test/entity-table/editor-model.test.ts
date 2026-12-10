import { describe, expect, it } from 'vitest';
import {
  addColumn,
  addRow,
  cellSummary,
  cellToForm,
  cleanColorRules,
  duplicateRow,
  formToCell,
  moveColumn,
  moveRow,
  removeColumn,
  rowKind,
  rowsToStateMap,
  setCell,
  setCellOption,
  setRowKind,
  stateMapToRows,
} from '../../src/entity-table/editor-model';
import type { TableConfig } from '../../src/entity-table/types';

const table = (): TableConfig => ({
  type: 'custom:graphic-entity-table-card',
  columns: [{ name: 'A' }, { name: 'B', align: 'right' }, { name: 'C', align: 'right' }],
  rows: [
    { cells: ['SoC', { entity: 'sensor.a' }, { entity: 'sensor.b' }] },
    { separator: true },
    { repeat: { from: 1, to: 2 }, cells: ['Z{n}', null, { entity: 'sensor.z_{nn}' }] },
  ],
});

describe('cell ↔ form', () => {
  it('detects the cell kind', () => {
    expect(cellToForm(null).kind).toBe('empty');
    expect(cellToForm('SoC')).toEqual({ kind: 'text', text: 'SoC' });
    expect(cellToForm({ entity: 'sensor.a', precision: 1 })).toEqual({ kind: 'entity', entity: 'sensor.a', precision: 1 });
    expect(cellToForm({ entities: ['sensor.a', { entity: 'sensor.b', factor: 2 }] }).entities).toEqual(['sensor.a', 'sensor.b']);
  });

  it('converts unit and highlight', () => {
    const form = cellToForm({ entity: 'x', unit: null, highlight: { max: 'red', min: 'blue' } });
    expect(form).toMatchObject({ hide_unit: true, highlight_max: 'red', highlight_min: 'blue' });
    expect(formToCell(form, undefined)).toEqual({ entity: 'x', unit: null, highlight: { max: 'red', min: 'blue' } });
  });

  it('turns pure text back into a string', () => {
    expect(formToCell({ kind: 'text', text: 'Hallo' }, undefined)).toBe('Hallo');
    expect(formToCell({ kind: 'text', text: 'Hallo', bold: true }, undefined)).toEqual({ text: 'Hallo', bold: true });
    expect(formToCell({ kind: 'empty' }, 'x')).toBeNull();
  });

  it('omits default values', () => {
    expect(formToCell({ kind: 'entity', entity: 'x', factor: 1, colspan: 1, separator: '', unit: '' }, undefined)).toEqual({
      entity: 'x',
    });
  });

  it('keeps colour rules, state texts and options of single entries', () => {
    const previous = {
      entities: ['sensor.a', { entity: 'sensor.b', unit: null }],
      colors: [{ from: 1, color: 'red' }],
      state_map: { on: 'ein' },
    };
    const cell = formToCell({ kind: 'entities', entities: ['sensor.b', 'sensor.c'], separator: ' / ' }, previous);
    expect(cell).toEqual({
      entities: [{ entity: 'sensor.b', unit: null }, 'sensor.c'],
      separator: ' / ',
      colors: [{ from: 1, color: 'red' }],
      state_map: { on: 'ein' },
    });
  });

  it('does not take value options into text cells', () => {
    expect(formToCell({ kind: 'text', text: 'a', precision: 2, factor: 3 }, undefined)).toBe('a');
  });
});

describe('state texts', () => {
  it('converts there and back', () => {
    const map = { on: 'ein', off: { text: 'aus', color: 'red' }, '': { text: 'keine', color: null } };
    const rows = stateMapToRows(map);
    expect(rows).toEqual([
      { state: 'on', text: 'ein' },
      { state: 'off', text: 'aus', color: 'red' },
      { state: '', text: 'keine', no_color: true },
    ]);
    expect(rowsToStateMap(rows)).toEqual(map);
    expect(rowsToStateMap([])).toBeUndefined();
  });
});

describe('colour rules', () => {
  it('removes empty fields and rules without colour', () => {
    expect(
      cleanColorRules([
        { from: 300, to: undefined, state: '', color: 'red' },
        { state: 'off', from: 5, color: 'blue' },
        { from: 1, color: '' },
      ]),
    ).toEqual([{ from: 300, color: 'red' }, { state: 'off', color: 'blue' }]);
    expect(cleanColorRules([])).toBeUndefined();
  });
});

describe('columns', () => {
  it('adds and deletes together with their cells', () => {
    expect(addColumn(table()).columns).toHaveLength(4);
    const removed = removeColumn(table(), 1);
    expect(removed.columns.map((c) => c.name)).toEqual(['A', 'C']);
    expect(removed.rows[0].cells).toEqual(['SoC', { entity: 'sensor.b' }]);
    expect(removed.rows[1]).toEqual({ separator: true });
  });

  it('keeps the last column', () => {
    const one: TableConfig = { type: 'x', columns: [{}], rows: [] };
    expect(removeColumn(one, 0)).toBe(one);
  });

  it('moves columns with their cells', () => {
    const moved = moveColumn(table(), 2, 0);
    expect(moved.columns.map((c) => c.name)).toEqual(['C', 'A', 'B']);
    expect(moved.rows[0].cells).toEqual([{ entity: 'sensor.b' }, 'SoC', { entity: 'sensor.a' }]);
    expect(moved.rows[2].cells).toEqual([{ entity: 'sensor.z_{nn}' }, 'Z{n}']);
  });
});

describe('rows', () => {
  it('adds row kinds', () => {
    const config = addRow(addRow(addRow(table(), 'cells'), 'separator'), 'repeat');
    expect(config.rows.slice(3).map(rowKind)).toEqual(['cells', 'separator', 'repeat']);
    expect(config.rows[3].cells).toEqual(['New row', null, null]);
    expect(config.rows[5].repeat).toEqual({ from: 1, to: 4 });
  });

  it('moves, deep-copies and changes the kind', () => {
    expect(moveRow(table(), 0, 2).rows.map(rowKind)).toEqual(['separator', 'repeat', 'cells']);
    const copy = duplicateRow(table(), 0);
    expect(copy.rows[1]).toEqual(copy.rows[0]);
    expect(copy.rows[1].cells).not.toBe(copy.rows[0].cells);
    expect(setRowKind(table(), 0, 'repeat', { from: 1, to: 16 }).rows[0].repeat).toEqual({ from: 1, to: 16 });
    expect(setRowKind(table(), 2, 'cells').rows[2]).toEqual({ cells: ['Z{n}', null, { entity: 'sensor.z_{nn}' }] });
    expect(setRowKind(table(), 1, 'cells').rows[1].cells).toEqual(['New row', null, null]);
  });

  it('sets cells and fills gaps', () => {
    const config = setCell({ type: 'x', columns: [{}, {}, {}], rows: [{ cells: ['a'] }] }, 0, 2, 'c');
    expect(config.rows[0].cells).toEqual(['a', null, 'c']);
    expect(setCell(config, 0, 2, null).rows[0].cells).toEqual(['a']);
  });

  it('sets colour rules and state texts on the cell', () => {
    const config = setCellOption(table(), 0, 1, 'colors', [{ from: 1, color: 'red' }]);
    expect(config.rows[0].cells![1]).toEqual({ entity: 'sensor.a', colors: [{ from: 1, color: 'red' }] });
    expect(setCellOption(config, 0, 1, 'colors', undefined).rows[0].cells![1]).toEqual({ entity: 'sensor.a' });
  });
});

describe('cellSummary', () => {
  it('shows text, entity without domain and number of further entries', () => {
    expect(cellSummary(null)).toBe('');
    expect(cellSummary('SoC')).toBe('SoC');
    expect(cellSummary({ entity: 'sensor.pack_1_soc' })).toBe('pack_1_soc');
    expect(cellSummary({ entities: ['sensor.a', 'sensor.b', 'sensor.c'] })).toBe('a +2');
  });
});
