import { LitElement, css, html, nothing, type PropertyValues, type TemplateResult } from 'lit';
import './entity-table-card-editor';
import { localize } from '../i18n';
import { collectEntities, resolveTable, validateConfig } from './resolve';
import type { Hass, Part, ResolvedCell, TableConfig } from './types';

const VERSION = '0.5.0';

export class EntityTableCard extends LitElement {
  static properties = {
    hass: { attribute: false },
    _config: { state: true },
  };

  hass?: Hass;
  private _config?: TableConfig;
  private _entities: string[] = [];

  setConfig(config: TableConfig): void {
    validateConfig(config);
    this._config = config;
    this._entities = collectEntities(config);
  }

  static getConfigElement(): HTMLElement {
    return document.createElement('graphic-entity-table-card-editor');
  }

  static getStubConfig(): Omit<TableConfig, 'type'> {
    return {
      columns: [{ name: localize(undefined, 'table.stub_first_column') }, { name: localize(undefined, 'table.stub_second_column'), align: 'right' }],
      rows: [{ cells: [localize(undefined, 'table.stub_row'), { entity: 'sun.sun' }] }],
    };
  }

  getCardSize(): number {
    return Math.max(1, Math.ceil((this._config?.rows.length ?? 1) / 2));
  }

  getGridOptions(): Record<string, unknown> {
    return { columns: 12, min_columns: 6 };
  }

  protected shouldUpdate(changed: PropertyValues): boolean {
    if (changed.has('_config')) return true;
    if (!changed.has('hass')) return false;
    const previous = changed.get('hass') as Hass | undefined;
    if (!previous || !this.hass) return true;
    if (previous.locale?.language !== this.hass.locale?.language) return true;
    return this._entities.some((id) => previous.states[id] !== this.hass!.states[id]);
  }

  private _openMoreInfo(event: Event, entityId: string): void {
    event.stopPropagation();
    this.dispatchEvent(new CustomEvent('hass-more-info', { detail: { entityId }, bubbles: true, composed: true }));
  }

  private _onKey(event: KeyboardEvent, entityId: string): void {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      this._openMoreInfo(event, entityId);
    }
  }

  private _renderPart(part: Part): TemplateResult {
    const style = part.color ? `color: ${part.color}` : '';
    if (!part.entity) return html`<span style=${style}>${part.text}</span>`;
    const entity = part.entity;
    return html`<span
      class="value"
      role="button"
      tabindex="0"
      title=${part.title ?? entity}
      style=${style}
      @click=${(event: Event) => this._openMoreInfo(event, entity)}
      @keydown=${(event: KeyboardEvent) => this._onKey(event, entity)}
      >${part.text}</span
    >`;
  }

  private _renderCell(cell: ResolvedCell): TemplateResult {
    const labels = cell.parts.filter((part) => !part.entity);
    const values = cell.parts.filter((part) => part.entity);
    const content = html`${labels.map((part) => this._renderPart(part))}${labels.length && values.length ? ' ' : nothing}${values.map(
      (part, index) => html`${index > 0 ? cell.separator : nothing}${this._renderPart(part)}`,
    )}${cell.suffix ? html`&nbsp;${cell.suffix}` : nothing}`;
    return html`<td class=${cell.bold ? 'bold' : ''} style="text-align: ${cell.align}" colspan=${cell.colspan}>${
      cell.small ? html`<small>${content}</small>` : content
    }</td>`;
  }

  protected render(): TemplateResult | typeof nothing {
    if (!this._config || !this.hass) return nothing;
    const config = this._config;
    const rows = resolveTable(config, this.hass);
    const hasHeader = config.columns.some((column) => column.name);
    return html`<ha-card .header=${config.title}>
      <div class="content ${config.title ? 'titled' : ''}">
        <table>
          ${hasHeader
            ? html`<thead>
                <tr>
                  ${config.columns.map(
                    (column, index) =>
                      html`<th
                        style="text-align: ${column.align ?? (index === 0 ? 'left' : 'right')}; ${column.width
                          ? `width: ${column.width}`
                          : ''}"
                      >
                        ${column.name ?? ''}
                      </th>`,
                  )}
                </tr>
              </thead>`
            : nothing}
          <tbody>
            ${rows.map((row) =>
              row.kind === 'separator'
                ? html`<tr class="separator"><td colspan=${row.colspan}><hr /></td></tr>`
                : html`<tr>${row.cells.map((cell) => this._renderCell(cell))}</tr>`,
            )}
          </tbody>
        </table>
      </div>
    </ha-card>`;
  }

  static styles = css`
    .content {
      padding: 8px 16px 16px;
    }
    .content.titled {
      padding-top: 0;
    }
    table {
      width: 100%;
      border-collapse: collapse;
    }
    th {
      font-weight: 500;
      padding: 2px 4px;
    }
    td {
      padding: 1px 4px;
      white-space: nowrap;
    }
    td.bold {
      font-weight: 500;
    }
    tr.separator td {
      padding: 0;
    }
    hr {
      border: none;
      border-top: 1px solid var(--divider-color);
      margin: 4px 0;
    }
    .value {
      cursor: pointer;
      border-radius: 3px;
    }
    .value:hover,
    .value:focus-visible {
      outline: none;
      text-decoration: underline dotted;
      background: var(--secondary-background-color);
    }
  `;
}

if (!customElements.get('graphic-entity-table-card')) {
  customElements.define('graphic-entity-table-card', EntityTableCard);
}

declare global {
  interface Window {
    customCards?: Array<Record<string, unknown>>;
  }
}

window.customCards = window.customCards ?? [];
if (!window.customCards.some((card) => card.type === 'graphic-entity-table-card')) {
  window.customCards.push({
    type: 'graphic-entity-table-card',
    name: 'Graphic Entity Table Card',
    description: localize(undefined, 'table.description'),
    preview: false,
    documentationURL: 'https://github.com/jgatringer/ha-cards',
  });
}

console.info(`%c graphic-entity-table-card %c ${VERSION} `, 'background:#03a9f4;color:#fff', 'background:#555;color:#fff');
