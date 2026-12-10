import { describe, expect, it } from 'vitest';
import { initialTab, isLegacyConfig, normalizeConfig, rememberKey, validateConfig } from '../../src/multitab/normalize';
import type { LegacyConfig, MultitabConfig } from '../../src/multitab/types';

const legacy: LegacyConfig = {
  type: 'custom:graphic-multitab-card',
  title: 'Haus-Status',
  icon: 'mdi:home-automation',
  options: { defaultTabIndex: 1 },
  styles: {
    '--mdc-theme-primary': 'orange',
    '--mdc-tab-color-default': 'rgba(0, 102, 255, 0.8)',
    '--mdc-tab-text-label-color-default': 'rgba(0, 0, 0, 1)',
    '--mdc-typography-button-font-size': '12px',
    '--mdc-icon-size': '18px',
    '--mdc-tab-height': '28px',
    '--mdc-tab-horizontal-padding': '2px',
  },
  layout_options: { grid_columns: 5 },
  tabs: [
    { attributes: { label: 'AC/DC', icon: 'mdi:flash-outline' }, card: { type: 'markdown', content: 'a' } },
    { attributes: { label: 'Klima' }, card: { type: 'vertical-stack', cards: [] } },
  ],
};

describe('normalizeConfig', () => {
  it('übernimmt das tabbed-card-Format vollständig', () => {
    expect(normalizeConfig(legacy)).toEqual({
      type: 'custom:graphic-multitab-card',
      title: 'Haus-Status',
      icon: 'mdi:home-automation',
      layout_options: { grid_columns: 5 },
      default_tab: 1,
      style: {
        active_color: 'orange',
        inactive_color: 'rgba(0, 102, 255, 0.8)',
        font_size: '12px',
        icon_size: '18px',
        tab_height: '28px',
        tab_padding: '2px',
      },
      tabs: [
        { label: 'AC/DC', icon: 'mdi:flash-outline', card: { type: 'markdown', content: 'a' } },
        { label: 'Klima', card: { type: 'vertical-stack', cards: [] } },
      ],
    });
  });

  it('setzt compact, wenn alle Tabs oder die Karte minWidth haben', () => {
    const allTabs: LegacyConfig = {
      type: 'x',
      tabs: [{ attributes: { label: 'a', minWidth: true } }, { attributes: { label: 'b', minWidth: true } }],
    };
    expect(normalizeConfig(allTabs).style).toEqual({ compact: true });
    const cardLevel: LegacyConfig = { type: 'x', attributes: { minWidth: true }, tabs: [{ attributes: { label: 'a' } }] };
    expect(normalizeConfig(cardLevel).style).toEqual({ compact: true });
    const mixed: LegacyConfig = {
      type: 'x',
      tabs: [{ attributes: { label: 'a', minWidth: true } }, { attributes: { label: 'b' } }],
    };
    expect(normalizeConfig(mixed).style).toBeUndefined();
  });

  it('lässt das eigene Format unverändert und kopiert die Tabs', () => {
    const own: MultitabConfig = { type: 'x', tabs: [{ label: 'a' }], style: { compact: true } };
    const result = normalizeConfig(own);
    expect(result).toEqual(own);
    expect(result.tabs[0]).not.toBe(own.tabs[0]);
  });

  it('erkennt das alte Format', () => {
    expect(isLegacyConfig({ type: 'x', tabs: [{ attributes: {} }] })).toBe(true);
    expect(isLegacyConfig({ type: 'x', styles: {}, tabs: [] })).toBe(true);
    expect(isLegacyConfig({ type: 'x', tabs: [{ label: 'a' }] })).toBe(false);
  });

  it('verlangt tabs', () => {
    expect(() => normalizeConfig({ type: 'x' } as unknown as MultitabConfig)).toThrow(/tabs/);
  });
});

describe('validateConfig', () => {
  it('verlangt mindestens einen Tab und Karten mit type', () => {
    expect(() => validateConfig({ type: 'x', tabs: [] })).toThrow(/at least one tab/);
    expect(() => validateConfig({ type: 'x', tabs: [{ card: {} as never }] })).toThrow(/tab 1/);
    expect(() => validateConfig({ type: 'x', tabs: [{ label: 'leer' }] })).not.toThrow();
  });
});

describe('initialTab', () => {
  const config: MultitabConfig = { type: 'x', tabs: [{}, {}, {}], default_tab: 1 };
  it('nimmt default_tab, gemerkt nur mit remember', () => {
    expect(initialTab(config, 2)).toBe(1);
    expect(initialTab({ ...config, remember: true }, 2)).toBe(2);
  });
  it('fällt bei ungültigen Werten auf Tab 0 zurück', () => {
    expect(initialTab({ ...config, default_tab: 7 }, undefined)).toBe(0);
    expect(initialTab({ ...config, remember: true, default_tab: 1 }, 9)).toBe(1);
  });
});

describe('rememberKey', () => {
  it('hängt an Titel und Tab-Namen', () => {
    expect(rememberKey({ type: 'x', title: 'Haus', tabs: [{ label: 'A' }, { icon: 'mdi:x' }, {}] })).toBe(
      'graphic-multitab-card:Haus:A|mdi:x|2',
    );
  });
});
