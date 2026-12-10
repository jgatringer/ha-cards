import type {
  Align,
  Cell,
  CellConfig,
  ColorRule,
  Hass,
  Part,
  ResolvedCell,
  ResolvedRow,
  RowConfig,
  StateMapEntry,
  TableConfig,
  ValueOptions,
  ValueSpec,
} from './types';

const MISSING = '–';
const NOT_AVAILABLE = new Set(['unavailable', 'unknown']);

export interface ExpandedRow {
  row: RowConfig;
  /** Gemeinsame Kennung aller Zeilen aus derselben Wiederholung */
  group?: number;
}

export function validateConfig(config: TableConfig): void {
  if (!Array.isArray(config.columns) || config.columns.length === 0) {
    throw new Error('graphic-entity-table-card: columns fehlt oder ist leer');
  }
  if (!Array.isArray(config.rows)) {
    throw new Error('graphic-entity-table-card: rows fehlt');
  }
  config.rows.forEach((row, index) => {
    const number = index + 1;
    if (row.repeat) {
      const { from, to } = row.repeat;
      if (!Number.isInteger(from) || !Number.isInteger(to) || from > to) {
        throw new Error(`graphic-entity-table-card: Zeile ${number}: repeat braucht ganze Zahlen from <= to`);
      }
    }
    const width = (row.cells ?? []).reduce<number>(
      (sum, cell) => sum + (cell && typeof cell === 'object' ? cell.colspan ?? 1 : 1),
      0,
    );
    if (width > config.columns.length) {
      throw new Error(
        `graphic-entity-table-card: Zeile ${number} hat ${width} Zellen, aber nur ${config.columns.length} Spalten`,
      );
    }
  });
}

function substitute<T>(value: T, n: number): T {
  if (typeof value === 'string') {
    return value.replaceAll('{nn}', String(n).padStart(2, '0')).replaceAll('{n}', String(n)) as T;
  }
  if (Array.isArray(value)) {
    return value.map((item) => substitute(item, n)) as T;
  }
  if (value && typeof value === 'object') {
    return Object.fromEntries(Object.entries(value).map(([key, item]) => [key, substitute(item, n)])) as T;
  }
  return value;
}

export function expandRows(rows: RowConfig[]): ExpandedRow[] {
  const result: ExpandedRow[] = [];
  rows.forEach((row, index) => {
    if (!row.repeat) {
      result.push({ row });
      return;
    }
    const { repeat, ...template } = row;
    for (let n = repeat.from; n <= repeat.to; n++) {
      result.push({ row: substitute(template, n), group: index });
    }
  });
  return result;
}

function language(hass: Hass): string {
  return hass.locale?.language ?? hass.language ?? 'de';
}

function formatNumber(value: number, precision: number | undefined, lang: string): string {
  const options: Intl.NumberFormatOptions =
    precision === undefined
      ? { maximumFractionDigits: 2, useGrouping: false }
      : { minimumFractionDigits: precision, maximumFractionDigits: precision, useGrouping: false };
  return new Intl.NumberFormat(lang, options).format(value);
}

function matchRule(rules: ColorRule[] | undefined, raw: string, numeric: number | undefined): string | undefined {
  for (const rule of rules ?? []) {
    if (rule.state !== undefined) {
      if (rule.state === raw) return rule.color;
      continue;
    }
    if (numeric === undefined) continue;
    if (rule.from !== undefined && numeric < rule.from) continue;
    if (rule.to !== undefined && numeric >= rule.to) continue;
    return rule.color;
  }
  return undefined;
}

export interface FormattedValue {
  text: string;
  unit: string;
  color?: string;
  title?: string;
  numeric?: number;
}

export function formatValue(spec: ValueSpec, hass: Hass): FormattedValue {
  const entity = hass.states[spec.entity];
  if (!entity) {
    return { text: MISSING, unit: '', title: `${spec.entity} (nicht gefunden)` };
  }
  const title = typeof entity.attributes.friendly_name === 'string' ? entity.attributes.friendly_name : spec.entity;
  const rawValue = spec.attribute !== undefined ? entity.attributes[spec.attribute] : entity.state;
  const raw = rawValue === undefined || rawValue === null ? '' : String(rawValue);

  const factor = spec.factor ?? 1;
  let unit: string;
  if (spec.unit !== undefined) {
    unit = spec.unit ?? '';
  } else if (factor === 1 && spec.attribute === undefined && typeof entity.attributes.unit_of_measurement === 'string') {
    unit = entity.attributes.unit_of_measurement;
  } else {
    unit = '';
  }

  const mapped = spec.state_map?.[raw];
  if (mapped !== undefined) {
    const entry: StateMapEntry = typeof mapped === 'string' ? { text: mapped } : mapped;
    const color = entry.color === null ? undefined : entry.color ?? matchRule(spec.colors, raw, undefined) ?? spec.color;
    return { text: entry.text ?? raw, unit: '', color, title };
  }

  if (NOT_AVAILABLE.has(raw)) {
    return { text: MISSING, unit: '', title };
  }

  const parsed = raw.trim() === '' ? NaN : Number(raw);
  if (Number.isNaN(parsed)) {
    return { text: raw === '' ? MISSING : raw, unit, color: matchRule(spec.colors, raw, undefined) ?? spec.color, title };
  }

  const scaled = parsed * factor;
  const rounded = spec.precision === undefined ? scaled : Number(scaled.toFixed(spec.precision));
  return {
    text: formatNumber(scaled, spec.precision, language(hass)),
    unit,
    color: matchRule(spec.colors, raw, rounded) ?? spec.color,
    title,
    numeric: rounded,
  };
}

const VALUE_KEYS: Array<keyof ValueOptions> = ['attribute', 'precision', 'factor', 'unit', 'color', 'colors', 'state_map'];

function valueOptions(source: ValueOptions): ValueOptions {
  const options: ValueOptions = {};
  for (const key of VALUE_KEYS) {
    if (source[key] !== undefined) (options as Record<string, unknown>)[key] = source[key];
  }
  return options;
}

function resolveCell(cell: Cell, columnAlign: Align, defaults: ValueOptions, hass: Hass): ResolvedCell {
  const base: ResolvedCell = {
    parts: [],
    separator: '/',
    suffix: '',
    align: columnAlign,
    colspan: 1,
    small: false,
    bold: false,
  };
  if (cell === null || cell === undefined) return base;
  if (typeof cell === 'string') return { ...base, parts: [{ text: cell }] };

  const config: CellConfig = cell;
  const resolved: ResolvedCell = {
    ...base,
    separator: config.separator ?? '/',
    align: config.align ?? columnAlign,
    colspan: config.colspan ?? 1,
    small: config.small ?? false,
    bold: config.bold ?? false,
  };

  const shared = { ...defaults, ...valueOptions(config) };
  const specs: ValueSpec[] = [];
  if (config.entity) specs.push({ ...shared, entity: config.entity });
  for (const item of config.entities ?? []) {
    specs.push(typeof item === 'string' ? { ...shared, entity: item } : { ...shared, ...item });
  }

  if (specs.length === 0) {
    resolved.parts = [{ text: config.text ?? '', color: config.color }];
    return resolved;
  }

  const values = specs.map((spec) => ({ spec, value: formatValue(spec, hass) }));
  resolved.parts = values.map(({ spec, value }) => {
    const part: Part = { text: value.text, entity: spec.entity };
    if (value.color !== undefined) part.color = value.color;
    if (value.title !== undefined) part.title = value.title;
    if (value.numeric !== undefined) part.numeric = value.numeric;
    return part;
  });
  // Einheit einmal hinter der Zelle; bei mehreren Werten die erste vorhandene
  resolved.suffix = values.find(({ value }) => value.unit !== '')?.value.unit ?? '';
  if (config.text) resolved.parts.unshift({ text: config.text });
  return resolved;
}

function cellHighlight(cell: Cell): CellConfig['highlight'] {
  return cell && typeof cell === 'object' ? cell.highlight : undefined;
}

function applyHighlights(expanded: ExpandedRow[], resolved: ResolvedRow[]): void {
  const groups = new Map<number, number[]>();
  expanded.forEach((entry, index) => {
    if (entry.group === undefined) return;
    groups.set(entry.group, [...(groups.get(entry.group) ?? []), index]);
  });

  for (const indices of groups.values()) {
    const template = expanded[indices[0]].row.cells ?? [];
    template.forEach((cell, column) => {
      const highlight = cellHighlight(cell);
      if (!highlight) return;
      const candidates = indices
        .map((index) => {
          const row = resolved[index];
          const part = row.kind === 'cells' ? row.cells[column]?.parts.find((p) => p.entity) : undefined;
          return part && part.numeric !== undefined ? { part, value: part.numeric } : undefined;
        })
        .filter((candidate): candidate is { part: Part; value: number } => candidate !== undefined);
      if (candidates.length < 2) return;
      const values = candidates.map((candidate) => candidate.value);
      const max = Math.max(...values);
      const min = Math.min(...values);
      if (max === min) return;
      const top = candidates.find((candidate) => candidate.value === max);
      const bottom = candidates.find((candidate) => candidate.value === min);
      if (highlight.max && top) top.part.color = highlight.max;
      if (highlight.min && bottom) bottom.part.color = highlight.min;
    });
  }
}

export function resolveTable(config: TableConfig, hass: Hass): ResolvedRow[] {
  const expanded = expandRows(config.rows);
  const defaults = config.defaults ?? {};
  const width = config.columns.length;

  const resolved: ResolvedRow[] = expanded.map(({ row }) => {
    if (row.separator) return { kind: 'separator', colspan: width };
    let column = 0;
    const cells = (row.cells ?? []).map((cell) => {
      const align: Align = config.columns[column]?.align ?? (column === 0 ? 'left' : 'right');
      const result = resolveCell(cell, align, defaults, hass);
      column += result.colspan;
      return result;
    });
    return { kind: 'cells', cells };
  });

  applyHighlights(expanded, resolved);
  return resolved;
}

/** Alle Entitäten der Konfiguration, damit die Karte nur bei deren Änderungen neu zeichnet */
export function collectEntities(config: TableConfig): string[] {
  const entities = new Set<string>();
  for (const { row } of expandRows(config.rows)) {
    for (const cell of row.cells ?? []) {
      if (!cell || typeof cell !== 'object') continue;
      if (cell.entity) entities.add(cell.entity);
      for (const item of cell.entities ?? []) entities.add(typeof item === 'string' ? item : item.entity);
    }
  }
  return [...entities];
}
