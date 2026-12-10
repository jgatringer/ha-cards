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

/** Farbregel: Zahlbereich [from, to) nach Faktor oder exakter Zustand. Die erste passende Regel gilt. */
export interface ColorRule {
  from?: number;
  to?: number;
  state?: string;
  color: string;
}

export interface StateMapEntry {
  text?: string;
  /** null hebt eine Zellfarbe für diesen Zustand auf */
  color?: string | null;
}

/** Wie ein einzelner Entitätswert gelesen und dargestellt wird */
export interface ValueOptions {
  attribute?: string;
  precision?: number;
  factor?: number;
  /** Eigene Einheit; null oder '' blendet sie aus. Ohne Angabe: Einheit der Entität, solange factor 1 ist. */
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
  /** Mehrere Werte in einer Zelle, jeder für sich anklickbar. Optionen der Zelle gelten als Vorgabe. */
  entities?: Array<string | ValueSpec>;
  /** Trenner zwischen mehreren Werten, Vorgabe '/' */
  separator?: string;
  align?: Align;
  colspan?: number;
  small?: boolean;
  bold?: boolean;
  /** Nur in Wiederholzeilen: höchsten und niedrigsten Wert dieser Spalte einfärben */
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
  /** Zeile für n = from..to wiederholen; {n} und {nn} (zweistellig) werden in allen Texten ersetzt */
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
  /** Vorgaben für alle Entitätswerte der Karte */
  defaults?: ValueOptions;
}

export interface Part {
  text: string;
  entity?: string;
  color?: string;
  title?: string;
  /** Zahlenwert für die Markierung von Höchst- und Tiefstwert */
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
