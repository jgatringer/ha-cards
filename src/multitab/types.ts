export type CardConfig = Record<string, unknown> & { type: string };

export interface TabConfig {
  label?: string;
  icon?: string;
  card?: CardConfig;
}

export interface TabStyle {
  /** Farbe von Text, Symbol und Strich des aktiven Tabs */
  active_color?: string;
  /** Farbe der übrigen Tabs */
  inactive_color?: string;
  /** CSS-Größen, z. B. 12px */
  font_size?: string;
  icon_size?: string;
  tab_height?: string;
  tab_padding?: string;
  /** Tabs nur so breit wie ihr Inhalt statt gleichmäßig über die ganze Breite */
  compact?: boolean;
}

export interface MultitabConfig {
  type: string;
  title?: string;
  icon?: string;
  tabs: TabConfig[];
  style?: TabStyle;
  /** Index des Tabs, der beim Laden offen ist */
  default_tab?: number;
  /** Zuletzt gewählten Tab im Browser merken */
  remember?: boolean;
  grid_options?: Record<string, unknown>;
  layout_options?: Record<string, unknown>;
  visibility?: unknown[];
}

/** Format der Karte custom:tabbed-card (kinghat), das weiter gelesen wird */
export interface LegacyTabAttributes {
  label?: string;
  icon?: string;
  minWidth?: boolean;
  isMinWidthIndicator?: boolean;
  [key: string]: unknown;
}

export interface LegacyTab {
  attributes?: LegacyTabAttributes;
  styles?: Record<string, string>;
  card?: CardConfig;
}

export interface LegacyConfig {
  type: string;
  title?: string;
  icon?: string;
  options?: { defaultTabIndex?: number };
  styles?: Record<string, string>;
  attributes?: LegacyTabAttributes;
  tabs: LegacyTab[];
  [key: string]: unknown;
}

export interface Hass {
  states: Record<string, unknown>;
  [key: string]: unknown;
}

export interface LovelaceCard extends HTMLElement {
  hass?: Hass;
  editMode?: boolean;
  preview?: boolean;
}

export interface CardHelpers {
  createCardElement(config: CardConfig): LovelaceCard;
}
