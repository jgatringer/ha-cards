import { LitElement, css, html, nothing, type TemplateResult } from 'lit';
import {
  addColumn,
  addRow,
  cellSummary,
  cellToForm,
  cleanColorRules,
  duplicateRow,
  formToCell,
  moveColumn,
  moveRow,
  removeColumn,
  removeRow,
  rowKind,
  rowsToStateMap,
  setCell,
  setCellOption,
  setRowKind,
  stateMapToRows,
  updateColumn,
  type CellForm,
  type RowKind,
  type StateMapRow,
} from './editor-model';
import type { Cell, CellConfig, ColorRule, ColumnConfig, TableConfig } from './types';

type Selection =
  | { kind: 'column'; index: number }
  | { kind: 'row'; row: number }
  | { kind: 'cell'; row: number; column: number }
  | undefined;

type Schema = Record<string, unknown>;
type Hass = Record<string, unknown>;

const LABELS: Record<string, string> = {
  title: 'Titel',
  name: 'Name',
  align: 'Ausrichtung',
  width: 'Breite',
  row_kind: 'Zeilenart',
  from: 'von',
  to: 'bis',
  repeat_from: 'von (n)',
  repeat_to: 'bis (n)',
  kind: 'Inhalt',
  text: 'Text',
  entity: 'Entität',
  entities: 'Entitäten',
  entities_text: 'Entitäten (mit Komma getrennt)',
  separator: 'Trenner',
  attribute: 'Attribut statt Zustand',
  factor: 'Faktor',
  precision: 'Nachkommastellen',
  unit: 'Einheit',
  hide_unit: 'Einheit ausblenden',
  color: 'Farbe',
  colspan: 'Spalten überspannen',
  small: 'Klein',
  bold: 'Fett',
  highlight_max: 'Farbe Höchstwert',
  highlight_min: 'Farbe Tiefstwert',
  state: 'Zustand',
  no_color: 'ohne Farbe',
};

const HELPERS: Record<string, string> = {
  width: 'CSS, z. B. 32% oder 80px',
  factor: 'z. B. 1000 für V → mV',
  unit: 'leer = Einheit der Entität (nur ohne Faktor)',
  color: 'CSS-Farbe, z. B. red oder #3399ff',
  separator: 'Vorgabe /',
  entity: 'In Wiederholzeilen: {n} = 1, 2 …, {nn} = 01, 02 …',
  entities_text: '{n} = 1, 2 …, {nn} = 01, 02 …',
  from: 'ab diesem Wert (nach Faktor)',
  to: 'bis unter diesem Wert',
  state: 'leer = leerer Zustand',
};

const ALIGN_OPTIONS = [
  { value: '', label: 'Vorgabe der Spalte' },
  { value: 'left', label: 'links' },
  { value: 'center', label: 'Mitte' },
  { value: 'right', label: 'rechts' },
];

const KIND_OPTIONS = [
  { value: 'empty', label: 'leer' },
  { value: 'text', label: 'Text' },
  { value: 'entity', label: 'Entität' },
  { value: 'entities', label: 'Mehrere Entitäten' },
];

const ROW_KIND_OPTIONS = [
  { value: 'cells', label: 'Zeile' },
  { value: 'repeat', label: 'Wiederholzeile' },
  { value: 'separator', label: 'Trennlinie' },
];

const text = { text: {} };
const select = (options: Array<{ value: string; label: string }>): Schema => ({ select: { mode: 'dropdown', options } });

const COLUMN_SCHEMA = [
  { name: 'name', selector: text },
  {
    type: 'grid',
    name: '',
    schema: [
      { name: 'align', required: true, selector: select(ALIGN_OPTIONS.slice(1)) },
      { name: 'width', selector: text },
    ],
  },
];

const COLOR_RULE_SCHEMA = [
  {
    type: 'grid',
    name: '',
    schema: [
      { name: 'from', selector: { number: { mode: 'box', step: 'any' } } },
      { name: 'to', selector: { number: { mode: 'box', step: 'any' } } },
      { name: 'state', selector: text },
      { name: 'color', selector: text },
    ],
  },
];

const STATE_MAP_SCHEMA = [
  {
    type: 'grid',
    name: '',
    schema: [
      { name: 'state', selector: text },
      { name: 'text', selector: text },
      { name: 'color', selector: text },
      { name: 'no_color', selector: { boolean: {} } },
    ],
  },
];

function cellSchema(kind: CellForm['kind'], repeat: boolean): Schema[] {
  const schema: Schema[] = [{ name: 'kind', required: true, selector: select(KIND_OPTIONS) }];
  if (kind === 'empty') return schema;
  if (kind === 'text') {
    schema.push({ name: 'text', selector: text });
  } else {
    if (kind === 'entity') schema.push({ name: 'entity', selector: repeat ? text : { entity: {} } });
    else {
      schema.push(
        repeat ? { name: 'entities_text', selector: text } : { name: 'entities', selector: { entity: { multiple: true } } },
      );
      schema.push({ name: 'separator', selector: text });
    }
    schema.push({ name: 'text', selector: text });
    schema.push({
      type: 'expandable',
      name: '',
      title: 'Wert',
      expanded: true,
      schema: [
        {
          type: 'grid',
          name: '',
          schema: [
            { name: 'factor', selector: { number: { mode: 'box', step: 'any' } } },
            { name: 'precision', selector: { number: { mode: 'box', min: 0, max: 6 } } },
            { name: 'unit', selector: text },
            { name: 'hide_unit', selector: { boolean: {} } },
          ],
        },
        { name: 'attribute', selector: text },
      ],
    });
    if (repeat) {
      schema.push({
        type: 'expandable',
        name: '',
        title: 'Höchst- und Tiefstwert der Spalte markieren',
        schema: [
          {
            type: 'grid',
            name: '',
            schema: [
              { name: 'highlight_max', selector: text },
              { name: 'highlight_min', selector: text },
            ],
          },
        ],
      });
    }
  }
  schema.push({
    type: 'expandable',
    name: '',
    title: 'Darstellung',
    schema: [
      {
        type: 'grid',
        name: '',
        schema: [
          { name: 'color', selector: text },
          { name: 'align', selector: select(ALIGN_OPTIONS) },
          { name: 'colspan', selector: { number: { mode: 'box', min: 1, max: 12 } } },
          { name: 'small', selector: { boolean: {} } },
          { name: 'bold', selector: { boolean: {} } },
        ],
      },
    ],
  });
  return schema;
}

export class EntityTableCardEditor extends LitElement {
  static properties = {
    hass: { attribute: false },
    _config: { state: true },
    _selection: { state: true },
  };

  hass?: Hass;
  private _config?: TableConfig;
  private _selection: Selection;

  setConfig(config: TableConfig): void {
    this._config = config;
    this._clampSelection();
  }

  private _clampSelection(): void {
    const selection = this._selection;
    const config = this._config;
    if (!selection || !config) return;
    if (selection.kind === 'column' && selection.index >= config.columns.length) this._selection = undefined;
    if (selection.kind !== 'column' && selection.row >= config.rows.length) this._selection = undefined;
  }

  private _emit(config: TableConfig): void {
    this._config = config;
    this._clampSelection();
    this.dispatchEvent(new CustomEvent('config-changed', { detail: { config }, bubbles: true, composed: true }));
  }

  private _label = (schema: { name: string }): string => LABELS[schema.name] ?? schema.name;
  private _helper = (schema: { name: string }): string | undefined => HELPERS[schema.name];

  private _form(data: Record<string, unknown>, schema: Schema[], handler: (value: Record<string, unknown>) => void): TemplateResult {
    return html`<ha-form
      .hass=${this.hass}
      .data=${data}
      .schema=${schema}
      .computeLabel=${this._label}
      .computeHelper=${this._helper}
      @value-changed=${(event: CustomEvent<{ value: Record<string, unknown> }>) => {
        event.stopPropagation();
        handler(event.detail.value);
      }}
    ></ha-form>`;
  }

  private _iconButton(icon: string, title: string, action: () => void, disabled = false, danger = false): TemplateResult {
    return html`<button class="icon ${danger ? 'danger' : ''}" title=${title} ?disabled=${disabled} @click=${action}>
      <ha-icon .icon=${icon}></ha-icon>
    </button>`;
  }

  // ---------- Spalten ----------

  private _renderColumns(config: TableConfig): TemplateResult {
    const selected = this._selection?.kind === 'column' ? this._selection.index : undefined;
    return html`<div class="section">
      <div class="heading">
        <span>Spalten</span>
        ${this._iconButton('mdi:table-column-plus-after', 'Spalte hinzufügen', () => {
          const next = addColumn(config);
          this._selection = { kind: 'column', index: next.columns.length - 1 };
          this._emit(next);
        })}
      </div>
      <div class="chips">
        ${config.columns.map(
          (column, index) => html`<button
            class="chip ${selected === index ? 'selected' : ''}"
            @click=${() => (this._selection = selected === index ? undefined : { kind: 'column', index })}
          >
            ${column.name || `Spalte ${index + 1}`}
          </button>`,
        )}
      </div>
      ${selected !== undefined ? this._renderColumnDetails(config, selected) : nothing}
    </div>`;
  }

  private _renderColumnDetails(config: TableConfig, index: number): TemplateResult {
    const column = config.columns[index];
    return html`<div class="details">
      <div class="toolbar">
        <span class="subtitle">Spalte ${index + 1}</span>
        ${this._iconButton('mdi:arrow-left', 'Nach links', () => this._moveColumn(index, -1), index === 0)}
        ${this._iconButton('mdi:arrow-right', 'Nach rechts', () => this._moveColumn(index, 1), index === config.columns.length - 1)}
        ${this._iconButton(
          'mdi:delete',
          'Spalte mit allen Zellen löschen',
          () => this._emit(removeColumn(config, index)),
          config.columns.length <= 1,
          true,
        )}
      </div>
      ${this._form(
        { name: column.name ?? '', align: column.align ?? (index === 0 ? 'left' : 'right'), width: column.width ?? '' },
        COLUMN_SCHEMA,
        (value) => {
          const next: ColumnConfig = {};
          if (value.name) next.name = String(value.name);
          const defaultAlign = index === 0 ? 'left' : 'right';
          if (value.align && value.align !== defaultAlign) next.align = value.align as ColumnConfig['align'];
          if (value.width) next.width = String(value.width);
          this._emit(updateColumn(config, index, next));
        },
      )}
    </div>`;
  }

  private _moveColumn(index: number, offset: number): void {
    if (!this._config) return;
    this._selection = { kind: 'column', index: index + offset };
    this._emit(moveColumn(this._config, index, index + offset));
  }

  // ---------- Zeilen ----------

  private _renderRows(config: TableConfig): TemplateResult {
    const selection = this._selection;
    const selectedRow = selection && selection.kind !== 'column' ? selection.row : undefined;
    const insertAt = selectedRow === undefined ? undefined : selectedRow + 1;
    const add = (kind: RowKind): void => {
      const next = addRow(config, kind, insertAt);
      this._selection = { kind: 'row', row: insertAt ?? next.rows.length - 1 };
      this._emit(next);
    };
    return html`<div class="section">
      <div class="heading">
        <span>Zeilen</span>
        <span class="hint">Zelle anklicken zum Bearbeiten, Zeilennummer für die Zeile</span>
      </div>
      <div class="grid-wrap">
        <table class="grid">
          <thead>
            <tr>
              <th></th>
              ${config.columns.map((column, index) => html`<th>${column.name || `Spalte ${index + 1}`}</th>`)}
            </tr>
          </thead>
          <tbody>
            ${config.rows.map((row, rowIndex) => this._renderGridRow(config, rowIndex, selectedRow === rowIndex))}
          </tbody>
        </table>
      </div>
      <div class="add-row">
        <button class="text" @click=${() => add('cells')}><ha-icon icon="mdi:table-row-plus-after"></ha-icon>Zeile</button>
        <button class="text" @click=${() => add('repeat')}><ha-icon icon="mdi:repeat"></ha-icon>Wiederholzeile</button>
        <button class="text" @click=${() => add('separator')}><ha-icon icon="mdi:minus"></ha-icon>Trennlinie</button>
      </div>
      ${selectedRow !== undefined ? this._renderRowDetails(config, selectedRow) : nothing}
    </div>`;
  }

  private _renderGridRow(config: TableConfig, rowIndex: number, rowSelected: boolean): TemplateResult {
    const row = config.rows[rowIndex];
    const kind = rowKind(row);
    const selection = this._selection;
    const rowButton = html`<td
      class="rownum ${rowSelected && selection?.kind === 'row' ? 'selected' : ''}"
      title=${kind === 'repeat' ? `Wiederholzeile ${row.repeat?.from}–${row.repeat?.to}` : 'Zeile bearbeiten'}
      @click=${() => (this._selection = { kind: 'row', row: rowIndex })}
    >
      ${kind === 'repeat' ? html`<ha-icon icon="mdi:repeat"></ha-icon>` : rowIndex + 1}
    </td>`;
    if (kind === 'separator') {
      return html`<tr class=${rowSelected ? 'row-selected' : ''}>
        ${rowButton}
        <td class="separator" colspan=${config.columns.length} @click=${() => (this._selection = { kind: 'row', row: rowIndex })}>
          <hr />
        </td>
      </tr>`;
    }
    const cells = row.cells ?? [];
    return html`<tr class=${rowSelected ? 'row-selected' : ''}>
      ${rowButton}
      ${config.columns.map((_, column) => {
        const cell = cells[column];
        const active = selection?.kind === 'cell' && selection.row === rowIndex && selection.column === column;
        const summary = cellSummary(cell);
        const isEntity = cell !== null && cell !== undefined && typeof cell === 'object' && (cell.entity || cell.entities?.length);
        return html`<td
          class="cell ${active ? 'selected' : ''} ${isEntity ? 'entity' : ''}"
          title=${summary}
          @click=${() => (this._selection = { kind: 'cell', row: rowIndex, column })}
        >
          ${summary || html`<span class="empty">–</span>`}
        </td>`;
      })}
    </tr>`;
  }

  private _renderRowDetails(config: TableConfig, rowIndex: number): TemplateResult {
    const row = config.rows[rowIndex];
    const kind = rowKind(row);
    const selection = this._selection;
    const schema: Schema[] = [{ name: 'row_kind', required: true, selector: select(ROW_KIND_OPTIONS) }];
    if (kind === 'repeat') {
      schema.push({
        type: 'grid',
        name: '',
        schema: [
          { name: 'repeat_from', selector: { number: { mode: 'box', min: 0 } } },
          { name: 'repeat_to', selector: { number: { mode: 'box', min: 0 } } },
        ],
      });
    }
    return html`<div class="details">
      <div class="toolbar">
        <span class="subtitle">Zeile ${rowIndex + 1}</span>
        ${this._iconButton('mdi:arrow-up', 'Nach oben', () => this._moveRow(rowIndex, -1), rowIndex === 0)}
        ${this._iconButton('mdi:arrow-down', 'Nach unten', () => this._moveRow(rowIndex, 1), rowIndex === config.rows.length - 1)}
        ${this._iconButton('mdi:content-copy', 'Zeile kopieren', () => {
          this._selection = { kind: 'row', row: rowIndex + 1 };
          this._emit(duplicateRow(config, rowIndex));
        })}
        ${this._iconButton('mdi:delete', 'Zeile löschen', () => {
          this._selection = undefined;
          this._emit(removeRow(config, rowIndex));
        }, false, true)}
      </div>
      ${this._form(
        { row_kind: kind, repeat_from: row.repeat?.from ?? 1, repeat_to: row.repeat?.to ?? 4 },
        schema,
        (value) => {
          const nextKind = (value.row_kind as RowKind | undefined) ?? kind;
          const from = Number(value.repeat_from);
          const to = Number(value.repeat_to);
          const repeat = Number.isInteger(from) && Number.isInteger(to) && from <= to ? { from, to } : row.repeat;
          this._emit(setRowKind(config, rowIndex, nextKind, nextKind === 'repeat' ? repeat : undefined));
        },
      )}
      ${selection?.kind === 'cell' && selection.row === rowIndex && kind !== 'separator'
        ? this._renderCellDetails(config, rowIndex, selection.column, kind === 'repeat')
        : nothing}
    </div>`;
  }

  private _moveRow(index: number, offset: number): void {
    if (!this._config) return;
    const selection = this._selection;
    this._selection =
      selection?.kind === 'cell' ? { ...selection, row: index + offset } : { kind: 'row', row: index + offset };
    this._emit(moveRow(this._config, index, index + offset));
  }

  // ---------- Zelle ----------

  private _renderCellDetails(config: TableConfig, rowIndex: number, column: number, repeat: boolean): TemplateResult {
    const cell: Cell | undefined = config.rows[rowIndex].cells?.[column];
    const form = cellToForm(cell);
    const data: Record<string, unknown> = {
      ...form,
      entities_text: (form.entities ?? []).join(', '),
      align: form.align ?? '',
    };
    const columnName = config.columns[column]?.name || `Spalte ${column + 1}`;
    const valueCell = form.kind === 'entity' || form.kind === 'entities';
    const cellConfig: CellConfig = cell && typeof cell === 'object' ? cell : {};
    return html`<div class="cell-details">
      <div class="subtitle">Zelle: Zeile ${rowIndex + 1}, ${columnName}</div>
      ${this._form(data, cellSchema(form.kind, repeat), (value) => {
        const next = { ...value } as unknown as CellForm & { entities_text?: string };
        next.kind = next.kind ?? form.kind;
        if (repeat && next.kind === 'entities') {
          next.entities = String(value.entities_text ?? '')
            .split(',')
            .map((entry) => entry.trim())
            .filter((entry) => entry !== '');
        }
        delete next.entities_text;
        this._emit(setCell(config, rowIndex, column, formToCell(next, cell)));
      })}
      ${valueCell ? this._renderColorRules(config, rowIndex, column, cellConfig.colors ?? []) : nothing}
      ${valueCell ? this._renderStateMap(config, rowIndex, column, stateMapToRows(cellConfig.state_map)) : nothing}
    </div>`;
  }

  private _renderColorRules(config: TableConfig, rowIndex: number, column: number, rules: ColorRule[]): TemplateResult {
    const save = (next: ColorRule[]): void => {
      // Eine frisch angelegte Regel ohne Farbe bleibt im Editor stehen, bis eine Farbe eingetragen ist
      const cleaned = cleanColorRules(next.filter((rule) => rule.color));
      const pending = next.filter((rule) => !rule.color);
      this._emit(setCellOption(config, rowIndex, column, 'colors', pending.length ? [...(cleaned ?? []), ...pending] : cleaned));
    };
    return html`<div class="list">
      <div class="list-heading">
        <span>Farbregeln</span>
        <span class="hint">erste passende gilt: Bereich von–bis oder ein Zustand</span>
        ${this._iconButton('mdi:plus', 'Regel hinzufügen', () => save([...rules, { color: '' }]))}
      </div>
      ${rules.map(
        (rule, index) => html`<div class="list-row">
          ${this._form({ ...rule }, COLOR_RULE_SCHEMA, (value) => {
            const next = [...rules];
            next[index] = value as unknown as ColorRule;
            save(next);
          })}
          ${this._iconButton('mdi:delete', 'Regel löschen', () => save(rules.filter((_, i) => i !== index)), false, true)}
        </div>`,
      )}
    </div>`;
  }

  private _renderStateMap(config: TableConfig, rowIndex: number, column: number, rows: StateMapRow[]): TemplateResult {
    const save = (next: StateMapRow[]): void => {
      this._emit(setCellOption(config, rowIndex, column, 'state_map', rowsToStateMap(next)));
    };
    return html`<div class="list">
      <div class="list-heading">
        <span>Zustandstexte</span>
        <span class="hint">z. B. on → ein, off → aus in Rot</span>
        ${this._iconButton('mdi:plus', 'Zustand hinzufügen', () => save([...rows, { state: `neu${rows.length + 1}` }]))}
      </div>
      ${rows.map(
        (row, index) => html`<div class="list-row">
          ${this._form({ ...row }, STATE_MAP_SCHEMA, (value) => {
            const next = [...rows];
            next[index] = value as unknown as StateMapRow;
            save(next);
          })}
          ${this._iconButton('mdi:delete', 'Zustand löschen', () => save(rows.filter((_, i) => i !== index)), false, true)}
        </div>`,
      )}
    </div>`;
  }

  protected render(): TemplateResult | typeof nothing {
    const config = this._config;
    if (!config || !this.hass) return nothing;
    return html`
      ${this._form({ title: config.title ?? '' }, [{ name: 'title', selector: text }], (value) => {
        const next = { ...config };
        if (value.title) next.title = String(value.title);
        else delete next.title;
        this._emit(next);
      })}
      ${this._renderColumns(config)} ${this._renderRows(config)}
    `;
  }

  static styles = css`
    :host {
      display: block;
    }
    .section {
      margin-top: 16px;
    }
    .heading {
      display: flex;
      align-items: center;
      gap: 8px;
      font-weight: 500;
      margin-bottom: 8px;
    }
    .hint {
      font-weight: normal;
      font-size: 12px;
      color: var(--secondary-text-color);
      flex: 1;
    }
    .subtitle {
      font-weight: 500;
      flex: 1;
    }
    .chips {
      display: flex;
      flex-wrap: wrap;
      gap: 6px;
    }
    .chip {
      border: 1px solid var(--divider-color);
      border-radius: 16px;
      padding: 4px 12px;
      background: none;
      color: var(--primary-text-color);
      cursor: pointer;
      font-family: inherit;
    }
    .chip.selected {
      border-color: var(--primary-color);
      color: var(--primary-color);
    }
    .details {
      margin-top: 12px;
      padding: 12px;
      border: 1px solid var(--divider-color);
      border-radius: 8px;
    }
    .toolbar {
      display: flex;
      align-items: center;
      gap: 2px;
      margin-bottom: 8px;
    }
    .cell-details {
      margin-top: 16px;
      padding-top: 12px;
      border-top: 1px solid var(--divider-color);
    }
    .cell-details .subtitle {
      display: block;
      margin-bottom: 8px;
    }
    .grid-wrap {
      overflow-x: auto;
    }
    table.grid {
      width: 100%;
      border-collapse: collapse;
      font-size: 13px;
      table-layout: fixed;
    }
    .grid th {
      font-weight: 500;
      text-align: left;
      padding: 4px;
      color: var(--secondary-text-color);
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    .grid th:first-child,
    .grid td.rownum {
      width: 32px;
    }
    .grid td {
      border: 1px solid var(--divider-color);
      padding: 4px;
      cursor: pointer;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    .grid td.rownum {
      text-align: center;
      color: var(--secondary-text-color);
      --mdc-icon-size: 16px;
    }
    .grid td.entity {
      color: var(--primary-color);
    }
    .grid td.selected {
      outline: 2px solid var(--primary-color);
      outline-offset: -2px;
    }
    .grid tr.row-selected td {
      background: var(--secondary-background-color);
    }
    .grid td.separator hr {
      border: none;
      border-top: 2px solid var(--divider-color);
      margin: 4px 0;
    }
    .grid .empty {
      color: var(--disabled-text-color);
    }
    .add-row {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
      margin-top: 8px;
    }
    button.text {
      display: inline-flex;
      align-items: center;
      gap: 4px;
      border: none;
      background: none;
      color: var(--primary-color);
      cursor: pointer;
      font-family: inherit;
      font-size: 14px;
      padding: 4px 6px;
      --mdc-icon-size: 18px;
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
      --mdc-icon-size: 20px;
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
    .list {
      margin-top: 12px;
    }
    .list-heading {
      display: flex;
      align-items: center;
      gap: 8px;
      font-weight: 500;
    }
    .list-row {
      display: flex;
      align-items: flex-start;
      gap: 4px;
      margin-top: 4px;
    }
    .list-row ha-form {
      flex: 1;
    }
  `;
}

if (!customElements.get('graphic-entity-table-card-editor')) {
  customElements.define('graphic-entity-table-card-editor', EntityTableCardEditor);
}
