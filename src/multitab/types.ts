export type CardConfig = Record<string, unknown> & { type: string };

export interface TabConfig {
  label?: string;
  icon?: string;
  card?: CardConfig;
}

export interface TabStyle {
  /** Colour of text, icon and underline of the active tab */
  active_color?: string;
  /** Colour of the other tabs */
  inactive_color?: string;
  /** CSS sizes, e.g. 12px */
  font_size?: string;
  icon_size?: string;
  tab_height?: string;
  tab_padding?: string;
  /** Tabs only as wide as their content instead of spread evenly across the full width */
  compact?: boolean;
}

export interface MultitabConfig {
  type: string;
  title?: string;
  icon?: string;
  tabs: TabConfig[];
  style?: TabStyle;
  /** Index of the tab that is open on load */
  default_tab?: number;
  /** Remember the last selected tab in the browser */
  remember?: boolean;
  grid_options?: Record<string, unknown>;
  layout_options?: Record<string, unknown>;
  visibility?: unknown[];
}

/** Format of custom:tabbed-card (kinghat), which is still read */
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
