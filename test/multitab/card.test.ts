import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import '../../src/multitab/multitab-card';
import type { MultitabCard } from '../../src/multitab/multitab-card';
import { styleVariables } from '../../src/multitab/multitab-card';
import { cleanConfig, moveTab } from '../../src/multitab/multitab-card-editor';
import type { CardConfig, LovelaceCard } from '../../src/multitab/types';

const created: Array<{ config: CardConfig; element: LovelaceCard }> = [];

beforeEach(() => {
  created.length = 0;
  window.loadCardHelpers = async () => ({
    createCardElement(config: CardConfig) {
      const element = document.createElement('div') as unknown as LovelaceCard;
      element.textContent = String(config.content ?? config.type);
      created.push({ config, element });
      return element;
    },
  });
  localStorage.clear();
});

afterEach(() => {
  document.body.innerHTML = '';
});

async function mount(config: Record<string, unknown>): Promise<MultitabCard> {
  const card = document.createElement('graphic-multitab-card') as MultitabCard;
  card.setConfig(config as never);
  card.hass = { states: {} };
  document.body.appendChild(card);
  await card.updateComplete;
  await vi.waitFor(() => expect(card.shadowRoot!.querySelector('.panel')!.textContent!.trim()).not.toBe(''));
  return card;
}

const config = {
  type: 'custom:graphic-multitab-card',
  tabs: [
    { label: 'Eins', icon: 'mdi:numeric-1', card: { type: 'markdown', content: 'A' } },
    { label: 'Zwei', card: { type: 'markdown', content: 'B' } },
  ],
};

describe('graphic-multitab-card', () => {
  it('shows the tabs and creates only the card of the open tab', async () => {
    const card = await mount(config);
    const tabs = card.shadowRoot!.querySelectorAll('.tab');
    expect([...tabs].map((tab) => tab.textContent!.trim())).toEqual(['Eins', 'Zwei']);
    expect(card.shadowRoot!.querySelector('.panel')!.textContent!.trim()).toBe('A');
    expect(created).toHaveLength(1);
  });

  it('switches tabs and keeps cards already created', async () => {
    const card = await mount(config);
    (card.shadowRoot!.querySelectorAll('.tab')[1] as HTMLElement).click();
    await vi.waitFor(() => expect(card.shadowRoot!.querySelector('.panel')!.textContent!.trim()).toBe('B'));
    (card.shadowRoot!.querySelectorAll('.tab')[0] as HTMLElement).click();
    await card.updateComplete;
    expect(card.shadowRoot!.querySelector('.panel')!.textContent!.trim()).toBe('A');
    expect(created).toHaveLength(2);
  });

  it('passes hass to created cards', async () => {
    const card = await mount(config);
    const hass = { states: { 'sensor.a': {} } };
    card.hass = hass;
    expect(created[0].element.hass).toBe(hass);
  });

  it('recreates a card after ll-rebuild and gives it hass', async () => {
    const card = await mount(config);
    created[0].element.dispatchEvent(new Event('ll-rebuild'));
    await vi.waitFor(() => expect(created).toHaveLength(2));
    await card.updateComplete;
    expect(created[1].element.hass).toEqual({ states: {} });
    expect(card.shadowRoot!.querySelector('.panel')!.firstElementChild).toBe(created[1].element);
  });

  it('reads the tabbed-card format and starts with defaultTabIndex', async () => {
    const card = await mount({
      type: 'custom:graphic-multitab-card',
      options: { defaultTabIndex: 1 },
      styles: { '--mdc-theme-primary': 'orange' },
      tabs: [
        { attributes: { label: 'AC' }, card: { type: 'markdown', content: 'A' } },
        { attributes: { label: 'DC' }, card: { type: 'markdown', content: 'B' } },
      ],
    });
    expect(card.shadowRoot!.querySelector('.panel')!.textContent!.trim()).toBe('B');
    expect(card.shadowRoot!.querySelector('.root')!.getAttribute('style')).toContain('--multitab-active-color: orange');
  });

  it('remembers the tab with remember', async () => {
    const card = await mount({ ...config, remember: true });
    (card.shadowRoot!.querySelectorAll('.tab')[1] as HTMLElement).click();
    await card.updateComplete;
    const second = await mount({ ...config, remember: true });
    await vi.waitFor(() => expect(second.shadowRoot!.querySelector('.panel')!.textContent!.trim()).toBe('B'));
  });

  it('switches with the arrow keys', async () => {
    const card = await mount(config);
    card.shadowRoot!.querySelector('.tabs')!.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowRight' }));
    await vi.waitFor(() => expect(card.shadowRoot!.querySelector('.panel')!.textContent!.trim()).toBe('B'));
  });
});

describe('editor helpers', () => {
  it('cleanConfig removes empty fields', () => {
    expect(
      cleanConfig({
        type: 'x',
        title: '',
        icon: '',
        default_tab: 0,
        remember: false,
        style: { active_color: '', compact: false, font_size: '12px' },
        tabs: [{ label: '', icon: 'mdi:a', card: { type: 'markdown' } }],
      }),
    ).toEqual({ type: 'x', style: { font_size: '12px' }, tabs: [{ icon: 'mdi:a', card: { type: 'markdown' } }] });
  });

  it('moveTab moves and ignores invalid targets', () => {
    const tabs = [{ label: 'a' }, { label: 'b' }, { label: 'c' }];
    expect(moveTab(tabs, 0, 2).map((t) => t.label)).toEqual(['b', 'c', 'a']);
    expect(moveTab(tabs, 0, -1)).toBe(tabs);
  });

  it('styleVariables sets only given values', () => {
    expect(styleVariables({ active_color: 'red', compact: true })).toBe('--multitab-active-color: red;');
  });
});
