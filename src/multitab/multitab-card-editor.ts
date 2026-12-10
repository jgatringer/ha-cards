import { LitElement, css, html, nothing, type TemplateResult } from 'lit';
import { normalizeConfig } from './normalize';
import type { CardConfig, Hass, LegacyConfig, MultitabConfig, TabConfig, TabStyle } from './types';

type FormData = Record<string, unknown>;

const LABELS: Record<string, string> = {
  title: 'Titel',
  icon: 'Symbol',
  default_tab: 'Start-Tab (0 = erster)',
  remember: 'Zuletzt gewählten Tab merken',
  style: 'Aussehen',
  active_color: 'Farbe aktiver Tab',
  inactive_color: 'Farbe übrige Tabs',
  font_size: 'Schriftgröße',
  icon_size: 'Symbolgröße',
  tab_height: 'Tab-Höhe',
  tab_padding: 'Innenabstand links/rechts',
  compact: 'Tabs nur so breit wie ihr Inhalt',
  label: 'Name',
};

const HELPERS: Record<string, string> = {
  active_color: 'CSS-Farbe, z. B. orange oder #ff9800',
  inactive_color: 'CSS-Farbe, z. B. rgba(0, 102, 255, 0.8)',
  font_size: 'z. B. 12px',
  icon_size: 'z. B. 18px',
  tab_height: 'z. B. 28px',
  tab_padding: 'z. B. 2px',
};

const text = { text: {} };

const GENERAL_SCHEMA = [
  {
    type: 'grid',
    name: '',
    schema: [
      { name: 'title', selector: text },
      { name: 'icon', selector: { icon: {} } },
    ],
  },
  {
    type: 'grid',
    name: '',
    schema: [
      { name: 'default_tab', selector: { number: { min: 0, mode: 'box' } } },
      { name: 'remember', selector: { boolean: {} } },
    ],
  },
  {
    type: 'expandable',
    name: 'style',
    title: 'Aussehen',
    schema: [
      {
        type: 'grid',
        name: '',
        schema: [
          { name: 'active_color', selector: text },
          { name: 'inactive_color', selector: text },
          { name: 'font_size', selector: text },
          { name: 'icon_size', selector: text },
          { name: 'tab_height', selector: text },
          { name: 'tab_padding', selector: text },
        ],
      },
      { name: 'compact', selector: { boolean: {} } },
    ],
  },
];

const TAB_SCHEMA = [
  {
    type: 'grid',
    name: '',
    schema: [
      { name: 'label', selector: text },
      { name: 'icon', selector: { icon: {} } },
    ],
  },
];

let editorElementsLoaded: Promise<void> | undefined;

/** hui-card-element-editor und hui-card-picker lädt HA erst mit einem Karteneditor; der Stapel-Editor bringt beide mit. */
function loadEditorElements(): Promise<void> {
  if (!editorElementsLoaded) {
    editorElementsLoaded = (async () => {
      if (customElements.get('hui-card-element-editor') && customElements.get('hui-card-picker')) return;
      const helpers = await window.loadCardHelpers!();
      const stack = helpers.createCardElement({ type: 'vertical-stack', cards: [] });
      const constructor = customElements.get('hui-vertical-stack-card') ?? stack.constructor;
      await (constructor as unknown as { getConfigElement(): Promise<HTMLElement> }).getConfigElement();
    })();
  }
  return editorElementsLoaded;
}

/** Leere Felder entfernen, damit die gespeicherte Konfiguration knapp bleibt */
export function cleanConfig(config: MultitabConfig): MultitabConfig {
  const result: MultitabConfig = { ...config };
  for (const key of ['title', 'icon'] as const) {
    if (result[key] === '' || result[key] === undefined) delete result[key];
  }
  if (result.default_tab === undefined || result.default_tab === 0) delete result.default_tab;
  if (!result.remember) delete result.remember;
  if (result.style) {
    const style: TabStyle = {};
    for (const [key, value] of Object.entries(result.style)) {
      if (value !== '' && value !== undefined && value !== false) (style as Record<string, unknown>)[key] = value;
    }
    if (Object.keys(style).length > 0) result.style = style;
    else delete result.style;
  }
  result.tabs = result.tabs.map((tab) => {
    const cleaned: TabConfig = {};
    if (tab.label) cleaned.label = tab.label;
    if (tab.icon) cleaned.icon = tab.icon;
    if (tab.card) cleaned.card = tab.card;
    return cleaned;
  });
  return result;
}

export function moveTab(tabs: TabConfig[], from: number, to: number): TabConfig[] {
  if (to < 0 || to >= tabs.length || from === to) return tabs;
  const result = [...tabs];
  const [tab] = result.splice(from, 1);
  result.splice(to, 0, tab);
  return result;
}

export class MultitabCardEditor extends LitElement {
  static properties = {
    hass: { attribute: false },
    lovelace: { attribute: false },
    _config: { state: true },
    _selected: { state: true },
    _picking: { state: true },
    _ready: { state: true },
  };

  hass?: Hass;
  lovelace?: unknown;
  private _config?: MultitabConfig;
  private _selected = 0;
  private _picking = false;
  private _ready = false;

  setConfig(config: MultitabConfig | LegacyConfig): void {
    this._config = normalizeConfig(config);
    if (this._selected >= this._config.tabs.length) this._selected = Math.max(0, this._config.tabs.length - 1);
  }

  connectedCallback(): void {
    super.connectedCallback();
    loadEditorElements()
      .then(() => {
        this._ready = true;
      })
      .catch((error: unknown) => {
        console.error('graphic-multitab-card: Karteneditor von Home Assistant nicht ladbar', error);
        this._ready = true;
      });
  }

  private _emit(config: MultitabConfig): void {
    this._config = config;
    this.dispatchEvent(
      new CustomEvent('config-changed', { detail: { config: cleanConfig(config) }, bubbles: true, composed: true }),
    );
  }

  private _computeLabel = (schema: { name: string }): string => LABELS[schema.name] ?? schema.name;
  private _computeHelper = (schema: { name: string }): string | undefined => HELPERS[schema.name];

  private _generalChanged(event: CustomEvent<{ value: FormData }>): void {
    event.stopPropagation();
    if (!this._config) return;
    const value = event.detail.value;
    this._emit({ ...this._config, ...value, tabs: this._config.tabs } as MultitabConfig);
  }

  private _tabChanged(event: CustomEvent<{ value: FormData }>): void {
    event.stopPropagation();
    if (!this._config) return;
    const tabs = [...this._config.tabs];
    tabs[this._selected] = { ...tabs[this._selected], ...(event.detail.value as TabConfig) };
    this._emit({ ...this._config, tabs });
  }

  private _cardChanged(event: CustomEvent<{ config: CardConfig }>): void {
    event.stopPropagation();
    if (!this._config) return;
    const tabs = [...this._config.tabs];
    tabs[this._selected] = { ...tabs[this._selected], card: event.detail.config };
    this._picking = false;
    this._emit({ ...this._config, tabs });
  }

  private _addTab(): void {
    if (!this._config) return;
    const tabs = [...this._config.tabs, { label: `Tab ${this._config.tabs.length + 1}` }];
    this._selected = tabs.length - 1;
    this._picking = true;
    this._emit({ ...this._config, tabs });
  }

  private _removeTab(): void {
    if (!this._config || this._config.tabs.length <= 1) return;
    const tabs = this._config.tabs.filter((_, index) => index !== this._selected);
    this._selected = Math.min(this._selected, tabs.length - 1);
    this._picking = false;
    this._emit({ ...this._config, tabs });
  }

  private _move(offset: number): void {
    if (!this._config) return;
    const target = this._selected + offset;
    const tabs = moveTab(this._config.tabs, this._selected, target);
    if (tabs === this._config.tabs) return;
    this._selected = target;
    this._emit({ ...this._config, tabs });
  }

  private _selectTab(index: number): void {
    this._selected = index;
    this._picking = false;
  }

  private _renderCardArea(tab: TabConfig): TemplateResult {
    if (!this._ready) return html`<div class="hint">Lade Karteneditor …</div>`;
    if (this._picking || !tab.card) {
      return html`${tab.card
          ? html`<button class="link" @click=${() => (this._picking = false)}>Abbrechen, Karte behalten</button>`
          : nothing}
        <hui-card-picker .hass=${this.hass} .lovelace=${this.lovelace} @config-changed=${this._cardChanged}></hui-card-picker>`;
    }
    return html`<hui-card-element-editor
      .hass=${this.hass}
      .lovelace=${this.lovelace}
      .value=${tab.card}
      @config-changed=${this._cardChanged}
    ></hui-card-element-editor>`;
  }

  protected render(): TemplateResult | typeof nothing {
    const config = this._config;
    if (!config || !this.hass) return nothing;
    const tab = config.tabs[this._selected] ?? {};
    const general: FormData = {
      title: config.title ?? '',
      icon: config.icon ?? '',
      default_tab: config.default_tab ?? 0,
      remember: config.remember ?? false,
      style: config.style ?? {},
    };
    return html`
      <ha-form
        .hass=${this.hass}
        .data=${general}
        .schema=${GENERAL_SCHEMA}
        .computeLabel=${this._computeLabel}
        .computeHelper=${this._computeHelper}
        @value-changed=${this._generalChanged}
      ></ha-form>

      <div class="tabbar">
        <div class="tabs">
          ${config.tabs.map(
            (item, index) => html`<button
              class="tab ${index === this._selected ? 'active' : ''}"
              @click=${() => this._selectTab(index)}
              title=${item.label ?? ''}
            >
              ${item.icon ? html`<ha-icon .icon=${item.icon}></ha-icon>` : nothing}<span
                >${item.label || `Tab ${index + 1}`}</span
              >
            </button>`,
          )}
        </div>
        <button class="icon" title="Tab hinzufügen" @click=${this._addTab}><ha-icon icon="mdi:plus"></ha-icon></button>
      </div>

      <div class="toolbar">
        <ha-form
          class="tabform"
          .hass=${this.hass}
          .data=${{ label: tab.label ?? '', icon: tab.icon ?? '' }}
          .schema=${TAB_SCHEMA}
          .computeLabel=${this._computeLabel}
          @value-changed=${this._tabChanged}
        ></ha-form>
        <div class="actions">
          <button class="icon" title="Nach links" ?disabled=${this._selected === 0} @click=${() => this._move(-1)}>
            <ha-icon icon="mdi:arrow-left"></ha-icon>
          </button>
          <button
            class="icon"
            title="Nach rechts"
            ?disabled=${this._selected === config.tabs.length - 1}
            @click=${() => this._move(1)}
          >
            <ha-icon icon="mdi:arrow-right"></ha-icon>
          </button>
          <button class="icon" title="Andere Karte wählen" @click=${() => (this._picking = true)}>
            <ha-icon icon="mdi:swap-horizontal"></ha-icon>
          </button>
          <button
            class="icon danger"
            title="Tab löschen"
            ?disabled=${config.tabs.length <= 1}
            @click=${this._removeTab}
          >
            <ha-icon icon="mdi:delete"></ha-icon>
          </button>
        </div>
      </div>

      <div class="card">${this._renderCardArea(tab)}</div>
    `;
  }

  static styles = css`
    :host {
      display: block;
    }
    .tabbar {
      display: flex;
      align-items: center;
      gap: 4px;
      margin-top: 16px;
      border-bottom: 1px solid var(--divider-color);
    }
    .tabs {
      display: flex;
      flex: 1;
      overflow-x: auto;
    }
    .tab {
      position: relative;
      display: flex;
      align-items: center;
      gap: 4px;
      padding: 8px 12px;
      border: none;
      background: none;
      cursor: pointer;
      white-space: nowrap;
      font-family: inherit;
      font-size: 14px;
      color: var(--secondary-text-color);
      --mdc-icon-size: 18px;
    }
    .tab.active {
      color: var(--primary-color);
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
    .toolbar {
      display: flex;
      align-items: flex-start;
      gap: 8px;
      margin: 12px 0;
    }
    .tabform {
      flex: 1;
    }
    .actions {
      display: flex;
      gap: 2px;
      padding-top: 8px;
    }
    button.icon {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: 36px;
      height: 36px;
      border: none;
      border-radius: 50%;
      background: none;
      cursor: pointer;
      color: var(--primary-text-color);
    }
    button.icon:hover:not([disabled]) {
      background: var(--secondary-background-color);
    }
    button.icon[disabled] {
      opacity: 0.35;
      cursor: default;
    }
    button.icon.danger {
      color: var(--error-color);
    }
    button.link {
      border: none;
      background: none;
      color: var(--primary-color);
      cursor: pointer;
      padding: 0 0 8px;
      font-family: inherit;
    }
    .card {
      border-left: 2px solid var(--divider-color);
      padding-left: 12px;
    }
    .hint {
      color: var(--secondary-text-color);
      padding: 8px 0;
    }
  `;
}

if (!customElements.get('graphic-multitab-card-editor')) {
  customElements.define('graphic-multitab-card-editor', MultitabCardEditor);
}
