export interface HassEntity {
  entity_id: string;
  state: string;
  attributes: Record<string, unknown>;
}

export interface Hass {
  states: Record<string, HassEntity>;
  locale?: { language: string };
  language?: string;
}

export type Align = 'left' | 'right' | 'center';

/** Colour rule: number range [from, to) after factor, or an exact state. The first matching rule applies. */
export interface ColorRule {
  from?: number;
  to?: number;
  state?: string;
  color: string;
}

export interface StateMapEntry {
  text?: string;
  /** null removes a cell colour for this state */
  color?: string | null;
}

/** How a single entity value is read and displayed */
export interface ValueOptions {
  attribute?: string;
  precision?: number;
  factor?: number;
  /** Own unit; null or '' hides it. If omitted: the entity's unit, as long as factor is 1. */
  unit?: string | null;
  color?: string;
  colors?: ColorRule[];
  state_map?: Record<string, string | StateMapEntry>;
}

export interface ValueSpec extends ValueOptions {
  entity: string;
}

export interface Highlight {
  max?: string;
  min?: string;
}

export interface CellConfig extends ValueOptions {
  text?: string;
  entity?: string;
  /** Several values in one cell, each clickable on its own. The cell's options act as defaults. */
  entities?: Array<string | ValueSpec>;
  /** Separator between several values, default '/' */
  separator?: string;
  align?: Align;
  colspan?: number;
  small?: boolean;
  bold?: boolean;
  /** Repeated rows only: colour the highest and lowest value of this column */
  highlight?: Highlight;
}

export type Cell = string | CellConfig | null;

export interface RepeatConfig {
  from: number;
  to: number;
}

export interface RowConfig {
  cells?: Cell[];
  separator?: boolean;
  /** Repeat the row for n = from..to; {n} and {nn} (two digits) are replaced in all texts */
  repeat?: RepeatConfig;
}

export interface ColumnConfig {
  name?: string;
  align?: Align;
  width?: string;
}

export interface TableConfig {
  type: string;
  title?: string;
  columns: ColumnConfig[];
  rows: RowConfig[];
  /** Defaults for all entity values of the card */
  defaults?: ValueOptions;
}

export interface Part {
  text: string;
  entity?: string;
  color?: string;
  title?: string;
  /** Numeric value used to mark the highest and lowest value */
  numeric?: number;
}

export interface ResolvedCell {
  parts: Part[];
  separator: string;
  suffix: string;
  align: Align;
  colspan: number;
  small: boolean;
  bold: boolean;
}

export type ResolvedRow = { kind: 'separator'; colspan: number } | { kind: 'cells'; cells: ResolvedCell[] };
