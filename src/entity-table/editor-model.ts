import type { Align, Cell, CellConfig, ColorRule, ColumnConfig, RowConfig, StateMapEntry, TableConfig } from './types';

export type CellKind = 'empty' | 'text' | 'entity' | 'entities';
export type RowKind = 'cells' | 'separator' | 'repeat';

/** Flache Formulardaten einer Zelle, wie ha-form sie braucht */
export interface CellForm {
  kind: CellKind;
  text?: string;
  entity?: string;
  entities?: string[];
  separator?: string;
  attribute?: string;
  factor?: number;
  precision?: number;
  unit?: string;
  hide_unit?: boolean;
  color?: string;
  align?: Align | '';
  colspan?: number;
  small?: boolean;
  bold?: boolean;
  highlight_max?: string;
  highlight_min?: string;
}

export interface StateMapRow {
  state: string;
  text?: string;
  color?: string;
  /** Zellfarbe für diesen Zustand aufheben */
  no_color?: boolean;
}

export function rowKind(row: RowConfig): RowKind {
  if (row.separator) return 'separator';
  if (row.repeat) return 'repeat';
  return 'cells';
}

export function cellKind(cell: Cell | undefined): CellKind {
  if (cell === null || cell === undefined) return 'empty';
  if (typeof cell === 'string') return 'text';
  if (cell.entities && cell.entities.length > 0) return 'entities';
  if (cell.entity) return 'entity';
  return 'text';
}

export function cellToForm(cell: Cell | undefined): CellForm {
  const kind = cellKind(cell);
  if (typeof cell === 'string') return { kind, text: cell };
  if (!cell) return { kind };
  const form: CellForm = { kind };
  const copy = <K extends keyof CellForm & keyof CellConfig>(key: K): void => {
    if (cell[key] !== undefined && cell[key] !== null) (form as unknown as Record<string, unknown>)[key] = cell[key];
  };
  (['text', 'entity', 'separator', 'attribute', 'factor', 'precision', 'color', 'align', 'colspan', 'small', 'bold'] as const).forEach(
    (key) => copy(key),
  );
  if (cell.entities) {
    // Einträge mit eigenen Optionen zeigt der Editor nur mit ihrer Entität; die Optionen bleiben beim Speichern erhalten
    form.entities = cell.entities.map((item) => (typeof item === 'string' ? item : item.entity));
  }
  if (cell.unit === null || cell.unit === '') form.hide_unit = true;
  else if (cell.unit !== undefined) form.unit = cell.unit;
  if (cell.highlight?.max) form.highlight_max = cell.highlight.max;
  if (cell.highlight?.min) form.highlight_min = cell.highlight.min;
  return form;
}

function present(value: unknown): boolean {
  return value !== undefined && value !== null && value !== '' && !(typeof value === 'number' && Number.isNaN(value));
}

/**
 * Formular zurück in eine Zelle. Optionen, die das Formular nicht kennt (colors, state_map, Optionen einzelner
 * Einträge in entities), werden aus der bisherigen Zelle übernommen.
 */
export function formToCell(form: CellForm, previous: Cell | undefined): Cell {
  if (form.kind === 'empty') return null;
  const old: CellConfig = previous && typeof previous === 'object' ? previous : {};
  const cell: CellConfig = {};

  if (form.kind === 'entity') {
    if (present(form.entity)) cell.entity = form.entity;
  } else if (form.kind === 'entities') {
    const previousItems = new Map(
      (old.entities ?? []).map((item) => [typeof item === 'string' ? item : item.entity, item] as const),
    );
    cell.entities = (form.entities ?? []).filter(present).map((id) => previousItems.get(id) ?? id);
    if (present(form.separator) && form.separator !== '/') cell.separator = form.separator;
  }

  if (present(form.text)) cell.text = form.text;
  if (form.kind !== 'text') {
    if (present(form.attribute)) cell.attribute = form.attribute;
    if (present(form.factor) && form.factor !== 1) cell.factor = form.factor;
    if (present(form.precision)) cell.precision = form.precision;
    if (form.hide_unit) cell.unit = null;
    else if (present(form.unit)) cell.unit = form.unit;
    if (old.colors) cell.colors = old.colors;
    if (old.state_map) cell.state_map = old.state_map;
    if (present(form.highlight_max) || present(form.highlight_min)) {
      cell.highlight = {};
      if (present(form.highlight_max)) cell.highlight.max = form.highlight_max;
      if (present(form.highlight_min)) cell.highlight.min = form.highlight_min;
    }
  }
  if (present(form.color)) cell.color = form.color;
  if (present(form.align)) cell.align = form.align as Align;
  if (present(form.colspan) && form.colspan !== 1) cell.colspan = form.colspan;
  if (form.small) cell.small = true;
  if (form.bold) cell.bold = true;

  const keys = Object.keys(cell);
  if (form.kind === 'text' && keys.length === 1 && keys[0] === 'text') return cell.text ?? '';
  if (form.kind === 'text' && keys.length === 0) return '';
  return cell;
}

export function stateMapToRows(map: CellConfig['state_map']): StateMapRow[] {
  return Object.entries(map ?? {}).map(([state, entry]) => {
    const value: StateMapEntry = typeof entry === 'string' ? { text: entry } : entry;
    const row: StateMapRow = { state };
    if (value.text !== undefined) row.text = value.text;
    if (value.color === null) row.no_color = true;
    else if (value.color !== undefined) row.color = value.color;
    return row;
  });
}

export function rowsToStateMap(rows: StateMapRow[]): CellConfig['state_map'] | undefined {
  if (rows.length === 0) return undefined;
  const map: Record<string, string | StateMapEntry> = {};
  for (const row of rows) {
    const state = row.state ?? '';
    if (row.no_color || present(row.color)) {
      const entry: StateMapEntry = {};
      if (present(row.text)) entry.text = row.text;
      entry.color = row.no_color ? null : row.color;
      map[state] = entry;
    } else {
      map[state] = row.text ?? '';
    }
  }
  return map;
}

export function cleanColorRules(rules: ColorRule[]): ColorRule[] | undefined {
  const cleaned = rules
    .map((rule) => {
      const result: ColorRule = { color: rule.color };
      if (present(rule.state)) result.state = rule.state;
      else {
        if (present(rule.from)) result.from = rule.from;
        if (present(rule.to)) result.to = rule.to;
      }
      return result;
    })
    .filter((rule) => present(rule.color));
  return cleaned.length > 0 ? cleaned : undefined;
}

/** Kurztext einer Zelle für die Übersicht im Editor */
export function cellSummary(cell: Cell | undefined): string {
  if (cell === null || cell === undefined) return '';
  if (typeof cell === 'string') return cell;
  const short = (id: string): string => id.slice(id.indexOf('.') + 1);
  if (cell.entities && cell.entities.length > 0) {
    const first = cell.entities[0];
    const name = short(typeof first === 'string' ? first : first.entity);
    return cell.entities.length > 1 ? `${name} +${cell.entities.length - 1}` : name;
  }
  if (cell.entity) return short(cell.entity);
  return cell.text ?? '';
}

function move<T>(items: T[], from: number, to: number): T[] {
  if (to < 0 || to >= items.length || from === to) return items;
  const result = [...items];
  const [item] = result.splice(from, 1);
  result.splice(to, 0, item);
  return result;
}

function withCells(rows: RowConfig[], change: (cells: Cell[]) => Cell[]): RowConfig[] {
  return rows.map((row) => (row.separator ? row : { ...row, cells: change([...(row.cells ?? [])]) }));
}

export function addColumn(config: TableConfig): TableConfig {
  return { ...config, columns: [...config.columns, { align: 'right' }] };
}

export function removeColumn(config: TableConfig, index: number): TableConfig {
  if (config.columns.length <= 1) return config;
  return {
    ...config,
    columns: config.columns.filter((_, i) => i !== index),
    rows: withCells(config.rows, (cells) => cells.filter((_, i) => i !== index)),
  };
}

export function moveColumn(config: TableConfig, from: number, to: number): TableConfig {
  const columns = move(config.columns, from, to);
  if (columns === config.columns) return config;
  const width = config.columns.length;
  return {
    ...config,
    columns,
    rows: withCells(config.rows, (cells) => {
      const padded = [...cells, ...Array<Cell>(Math.max(0, width - cells.length)).fill(null)];
      return trimTrailingEmpty(move(padded, from, to));
    }),
  };
}

export function updateColumn(config: TableConfig, index: number, column: ColumnConfig): TableConfig {
  const columns = [...config.columns];
  columns[index] = column;
  return { ...config, columns };
}

function trimTrailingEmpty(cells: Cell[]): Cell[] {
  const result = [...cells];
  while (result.length > 0 && result[result.length - 1] === null) result.pop();
  return result;
}

/** Vorbelegter Text in der ersten Zelle neuer Zeilen; der Editor übergibt ihn in der Sprache von Home Assistant */
export interface NewRowTexts {
  row: string;
  repeat: string;
}

const DEFAULT_ROW_TEXTS: NewRowTexts = { row: 'New row', repeat: 'Row {n}' };

export function newRow(kind: RowKind, width: number, texts: NewRowTexts = DEFAULT_ROW_TEXTS): RowConfig {
  if (kind === 'separator') return { separator: true };
  const cells: Cell[] = Array<Cell>(width).fill(null);
  cells[0] = kind === 'repeat' ? texts.repeat : texts.row;
  return kind === 'repeat' ? { repeat: { from: 1, to: 4 }, cells } : { cells };
}

export function addRow(config: TableConfig, kind: RowKind, at?: number, texts?: NewRowTexts): TableConfig {
  const rows = [...config.rows];
  rows.splice(at ?? rows.length, 0, newRow(kind, config.columns.length, texts));
  return { ...config, rows };
}

export function removeRow(config: TableConfig, index: number): TableConfig {
  return { ...config, rows: config.rows.filter((_, i) => i !== index) };
}

export function duplicateRow(config: TableConfig, index: number): TableConfig {
  const rows = [...config.rows];
  rows.splice(index + 1, 0, structuredClone(rows[index]));
  return { ...config, rows };
}

export function moveRow(config: TableConfig, from: number, to: number): TableConfig {
  const rows = move(config.rows, from, to);
  return rows === config.rows ? config : { ...config, rows };
}

export function setRowKind(
  config: TableConfig,
  index: number,
  kind: RowKind,
  repeat?: { from: number; to: number },
  texts?: NewRowTexts,
): TableConfig {
  const rows = [...config.rows];
  const current = rows[index];
  if (kind === 'separator') {
    rows[index] = { separator: true };
  } else {
    const cells = current.separator ? newRow('cells', config.columns.length, texts).cells : current.cells;
    rows[index] = kind === 'repeat' ? { repeat: repeat ?? current.repeat ?? { from: 1, to: 4 }, cells } : { cells };
  }
  return { ...config, rows };
}

export function setCell(config: TableConfig, rowIndex: number, column: number, cell: Cell): TableConfig {
  const rows = [...config.rows];
  const cells = [...(rows[rowIndex].cells ?? [])];
  while (cells.length <= column) cells.push(null);
  cells[column] = cell;
  rows[rowIndex] = { ...rows[rowIndex], cells: trimTrailingEmpty(cells) };
  return { ...config, rows };
}

export function setCellOption(
  config: TableConfig,
  rowIndex: number,
  column: number,
  key: 'colors' | 'state_map',
  value: unknown,
): TableConfig {
  const current = config.rows[rowIndex].cells?.[column];
  const base: CellConfig = current && typeof current === 'object' ? { ...current } : typeof current === 'string' ? { text: current } : {};
  if (value === undefined) delete base[key];
  else (base as Record<string, unknown>)[key] = value;
  return setCell(config, rowIndex, column, base);
}
