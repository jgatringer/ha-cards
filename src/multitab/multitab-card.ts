import { LitElement, css, html, nothing, type PropertyValues, type TemplateResult } from 'lit';
import './multitab-card-editor';
import { localize } from '../i18n';
import { initialTab, normalizeConfig, rememberKey, validateConfig } from './normalize';
import type { CardConfig, CardHelpers, Hass, LegacyConfig, LovelaceCard, MultitabConfig, TabStyle } from './types';

declare global {
  interface Window {
    loadCardHelpers?: () => Promise<CardHelpers>;
  }
}

const STYLE_VARIABLES: Record<Exclude<keyof TabStyle, 'compact'>, string> = {
  active_color: '--multitab-active-color',
  inactive_color: '--multitab-inactive-color',
  font_size: '--multitab-font-size',
  icon_size: '--multitab-icon-size',
  tab_height: '--multitab-tab-height',
  tab_padding: '--multitab-tab-padding',
};

export function styleVariables(style: TabStyle | undefined): string {
  return Object.entries(STYLE_VARIABLES)
    .map(([key, variable]) => {
      const value = style?.[key as keyof typeof STYLE_VARIABLES];
      return value ? `${variable}: ${value};` : undefined;
    })
    .filter((entry) => entry !== undefined)
    .join(' ');
}

let helpersPromise: Promise<CardHelpers> | undefined;

function cardHelpers(): Promise<CardHelpers> {
  if (!helpersPromise) {
    if (!window.loadCardHelpers) return Promise.reject(new Error('loadCardHelpers fehlt (nicht in Home Assistant?)'));
    helpersPromise = window.loadCardHelpers();
  }
  return helpersPromise;
}

export class MultitabCard extends LitElement {
  static properties = {
    _config: { state: true },
    _selected: { state: true },
    editMode: { type: Boolean },
    preview: { type: Boolean },
  };

  private _config?: MultitabConfig;
  private _selected = 0;
  private _hass?: Hass;
  private _cards: Array<LovelaceCard | undefined> = [];
  /** Erhöht sich bei jedem setConfig, damit verspätet erzeugte Karten einer alten Konfiguration verworfen werden */
  private _generation = 0;
  editMode = false;
  preview = false;

  setConfig(config: MultitabConfig | LegacyConfig): void {
    const normalized = normalizeConfig(config);
    validateConfig(normalized);
    this._config = normalized;
    this._cards = [];
    this._generation++;
    this._selected = initialTab(normalized, this._readRemembered(normalized));
  }

  set hass(hass: Hass | undefined) {
    this._hass = hass;
    for (const card of this._cards) {
      if (card && hass) card.hass = hass;
    }
  }

  get hass(): Hass | undefined {
    return this._hass;
  }

  static getConfigElement(): HTMLElement {
    return document.createElement('graphic-multitab-card-editor');
  }

  static getStubConfig(): Omit<MultitabConfig, 'type'> {
    return {
      tabs: [
        { label: 'Tab 1', icon: 'mdi:numeric-1-box-outline', card: { type: 'markdown', content: localize(undefined, 'multitab.stub_first') } },
        { label: 'Tab 2', icon: 'mdi:numeric-2-box-outline', card: { type: 'markdown', content: localize(undefined, 'multitab.stub_second') } },
      ],
    };
  }

  async getCardSize(): Promise<number> {
    const card = this._cards[this._selected] as (LovelaceCard & { getCardSize?: () => number | Promise<number> }) | undefined;
    const inner = card?.getCardSize ? await card.getCardSize() : 3;
    return inner + 1;
  }

  private _readRemembered(config: MultitabConfig): number | undefined {
    if (!config.remember) return undefined;
    try {
      const value = window.localStorage.getItem(rememberKey(config));
      return value === null ? undefined : Number(value);
    } catch {
      // localStorage kann gesperrt sein (privater Modus); dann gilt default_tab
      return undefined;
    }
  }

  private _remember(index: number): void {
    if (!this._config?.remember) return;
    try {
      window.localStorage.setItem(rememberKey(this._config), String(index));
    } catch {
      // siehe _readRemembered
    }
  }

  private async _createCard(index: number): Promise<void> {
    const config = this._config?.tabs[index]?.card;
    if (!config) return;
    const generation = this._generation;
    let card: LovelaceCard;
    try {
      const helpers = await cardHelpers();
      card = helpers.createCardElement(config);
    } catch (error) {
      card = this._errorCard(String(error), config);
    }
    if (generation !== this._generation) return;
    this._attach(card, index, config);
    this.requestUpdate();
  }

  private _attach(card: LovelaceCard, index: number, config: CardConfig): void {
    if (this._hass) card.hass = this._hass;
    if (this.editMode || this.preview) card.preview = true;
    // Karten, deren Code erst nachgeladen wird, melden ll-rebuild und müssen neu erzeugt werden.
    // Ohne neues Element mit hass blieben sie leer (früher tabbedfix.js).
    card.addEventListener(
      'll-rebuild',
      (event) => {
        event.stopPropagation();
        void this._rebuild(index, config);
      },
      { once: true },
    );
    this._cards[index] = card;
  }

  private async _rebuild(index: number, config: CardConfig): Promise<void> {
    const generation = this._generation;
    const helpers = await cardHelpers();
    if (generation !== this._generation) return;
    this._attach(helpers.createCardElement(config), index, config);
    this.requestUpdate();
  }

  private _errorCard(message: string, config: CardConfig): LovelaceCard {
    const card = document.createElement('hui-error-card') as LovelaceCard & { setConfig?: (c: unknown) => void };
    card.setConfig?.({ type: 'error', error: message, origConfig: config });
    return card;
  }

  private _select(index: number): void {
    if (index === this._selected) return;
    this._selected = index;
    this._remember(index);
    this.dispatchEvent(new CustomEvent('iron-resize', { bubbles: true, composed: true }));
  }

  private _onKeydown(event: KeyboardEvent): void {
    const count = this._config?.tabs.length ?? 0;
    if (count === 0) return;
    let next: number | undefined;
    if (event.key === 'ArrowRight') next = (this._selected + 1) % count;
    else if (event.key === 'ArrowLeft') next = (this._selected - 1 + count) % count;
    else if (event.key === 'Home') next = 0;
    else if (event.key === 'End') next = count - 1;
    if (next === undefined) return;
    event.preventDefault();
    this._select(next);
    const buttons = this.shadowRoot?.querySelectorAll<HTMLElement>('.tab');
    buttons?.[next]?.focus();
  }

  protected willUpdate(changed: PropertyValues): void {
    if (!this._config) return;
    if (changed.has('editMode') || changed.has('preview')) {
      for (const card of this._cards) if (card) card.preview = this.editMode || this.preview;
    }
    if (!this._cards[this._selected] && this._config.tabs[this._selected]?.card) {
      void this._createCard(this._selected);
    }
  }

  protected render(): TemplateResult | typeof nothing {
    const config = this._config;
    if (!config) return nothing;
    const selected = this._selected;
    const card = this._cards[selected];
    const tab = config.tabs[selected];
    return html`<div class="root ${config.style?.compact ? 'compact' : ''}" style=${styleVariables(config.style)}>
      ${config.title
        ? html`<div class="title">${config.icon ? html`<ha-icon .icon=${config.icon}></ha-icon>` : nothing}${config.title}</div>`
        : nothing}
      <div class="tabs" role="tablist" @keydown=${this._onKeydown}>
        ${config.tabs.map(
          (item, index) => html`<button
            class="tab ${index === selected ? 'active' : ''}"
            role="tab"
            aria-selected=${index === selected ? 'true' : 'false'}
            tabindex=${index === selected ? '0' : '-1'}
            title=${item.label ?? ''}
            @click=${() => this._select(index)}
          >
            ${item.icon ? html`<ha-icon .icon=${item.icon}></ha-icon>` : nothing}
            ${item.label ? html`<span class="label">${item.label}</span>` : nothing}
          </button>`,
        )}
      </div>
      <div class="panel" role="tabpanel">
        ${card ?? (tab?.card ? nothing : html`<div class="empty">${localize(this._hass, 'multitab.empty_tab')}</div>`)}
      </div>
    </div>`;
  }

  static styles = css`
    :host {
      display: block;
    }
    .title {
      display: flex;
      align-items: center;
      gap: 8px;
      padding: 8px 4px 4px;
      font-size: var(--ha-card-header-font-size, 20px);
      color: var(--ha-card-header-color, var(--primary-text-color));
    }
    .tabs {
      display: flex;
      overflow-x: auto;
      scrollbar-width: none;
      border-bottom: 1px solid var(--divider-color);
      margin-bottom: 8px;
    }
    .tabs::-webkit-scrollbar {
      display: none;
    }
    .tab {
      flex: 1 1 0;
      min-width: max-content;
      position: relative;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 4px;
      height: var(--multitab-tab-height, 40px);
      padding: 0 var(--multitab-tab-padding, 12px);
      border: none;
      background: none;
      cursor: pointer;
      font-family: inherit;
      font-size: var(--multitab-font-size, 14px);
      font-weight: 500;
      letter-spacing: 0.06em;
      text-transform: uppercase;
      white-space: nowrap;
      color: var(--multitab-inactive-color, var(--secondary-text-color));
      --mdc-icon-size: var(--multitab-icon-size, 20px);
      -webkit-tap-highlight-color: transparent;
    }
    .compact .tabs {
      column-gap: 8px;
    }
    .compact .tab {
      flex: 0 0 auto;
    }
    .tab:hover {
      background: var(--secondary-background-color);
    }
    .tab:focus-visible {
      outline: 2px solid var(--multitab-active-color, var(--primary-color));
      outline-offset: -2px;
    }
    .tab.active {
      color: var(--multitab-active-color, var(--primary-color));
    }
    .tab.active::after {
      content: '';
      position: absolute;
      left: 0;
      right: 0;
      bottom: 0;
      height: 2px;
      background: currentColor;
    }
    .empty {
      padding: 16px;
      color: var(--secondary-text-color);
    }
  `;
}

if (!customElements.get('graphic-multitab-card')) {
  customElements.define('graphic-multitab-card', MultitabCard);
}

window.customCards = window.customCards ?? [];
if (!window.customCards.some((card) => card.type === 'graphic-multitab-card')) {
  window.customCards.push({
    type: 'graphic-multitab-card',
    name: 'Graphic Multitab Card',
    description: localize(undefined, 'multitab.description'),
    preview: true,
    documentationURL: 'https://github.com/jgatringer/ha-cards',
  });
}
