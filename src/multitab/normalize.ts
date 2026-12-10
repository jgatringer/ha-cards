import type { LegacyConfig, LegacyTab, MultitabConfig, TabConfig, TabStyle } from './types';

const LEGACY_STYLE_MAP: Record<string, keyof TabStyle> = {
  '--mdc-theme-primary': 'active_color',
  '--mdc-tab-color-default': 'inactive_color',
  '--mdc-tab-text-label-color-default': 'inactive_color',
  '--mdc-typography-button-font-size': 'font_size',
  '--mdc-icon-size': 'icon_size',
  '--mdc-tab-height': 'tab_height',
  '--mdc-tab-horizontal-padding': 'tab_padding',
};

const PASSTHROUGH_KEYS = ['title', 'icon', 'grid_options', 'layout_options', 'visibility'] as const;

export function isLegacyConfig(config: Record<string, unknown>): boolean {
  if ('styles' in config || 'options' in config || 'attributes' in config) return true;
  const tabs = config.tabs;
  return Array.isArray(tabs) && tabs.some((tab) => tab && typeof tab === 'object' && 'attributes' in tab);
}

function convertStyles(styles: Record<string, string> | undefined): TabStyle {
  const style: TabStyle = {};
  for (const [variable, value] of Object.entries(styles ?? {})) {
    const key = LEGACY_STYLE_MAP[variable];
    // Die erste Angabe gewinnt, damit Text- und Symbolfarbe nicht gegenseitig überschrieben werden
    if (key && key !== 'compact' && style[key] === undefined) style[key] = value;
  }
  return style;
}

function convertTab(tab: LegacyTab): TabConfig {
  const result: TabConfig = {};
  if (tab.attributes?.label !== undefined) result.label = tab.attributes.label;
  if (tab.attributes?.icon !== undefined) result.icon = tab.attributes.icon;
  if (tab.card !== undefined) result.card = tab.card;
  return result;
}

/** Liest das eigene Format und das von custom:tabbed-card und liefert immer das eigene. */
export function normalizeConfig(input: MultitabConfig | LegacyConfig): MultitabConfig {
  if (!input || !Array.isArray(input.tabs)) {
    throw new Error('graphic-multitab-card: tabs is missing');
  }
  if (!isLegacyConfig(input as unknown as Record<string, unknown>)) {
    return { ...(input as MultitabConfig), tabs: input.tabs.map((tab) => ({ ...(tab as TabConfig) })) };
  }

  const legacy = input as LegacyConfig;
  const result: MultitabConfig = { type: legacy.type, tabs: legacy.tabs.map(convertTab) };
  for (const key of PASSTHROUGH_KEYS) {
    if (legacy[key] !== undefined) (result as unknown as Record<string, unknown>)[key] = legacy[key];
  }

  const style = convertStyles(legacy.styles);
  const compact =
    legacy.attributes?.minWidth === true ||
    (legacy.tabs.length > 0 && legacy.tabs.every((tab) => tab.attributes?.minWidth === true));
  if (compact) style.compact = true;
  if (Object.keys(style).length > 0) result.style = style;

  const defaultTab = legacy.options?.defaultTabIndex;
  if (typeof defaultTab === 'number') result.default_tab = defaultTab;
  return result;
}

export function validateConfig(config: MultitabConfig): void {
  if (!Array.isArray(config.tabs) || config.tabs.length === 0) {
    throw new Error('graphic-multitab-card: at least one tab is required');
  }
  config.tabs.forEach((tab, index) => {
    if (tab.card !== undefined && (typeof tab.card !== 'object' || typeof tab.card.type !== 'string')) {
      throw new Error(`graphic-multitab-card: tab ${index + 1} has a card without type`);
    }
  });
}

export function initialTab(config: MultitabConfig, remembered: number | undefined): number {
  const count = config.tabs.length;
  if (config.remember && remembered !== undefined && remembered >= 0 && remembered < count) return remembered;
  const start = config.default_tab ?? 0;
  return start >= 0 && start < count ? start : 0;
}

/** Schlüssel zum Merken des gewählten Tabs; hängt an Titel und Tab-Namen, nicht an den Karten darin */
export function rememberKey(config: MultitabConfig): string {
  const labels = config.tabs.map((tab, index) => tab.label ?? tab.icon ?? String(index));
  return `graphic-multitab-card:${config.title ?? ''}:${labels.join('|')}`;
}
