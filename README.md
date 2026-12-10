# HA Cards

> [!IMPORTANT]
> **This repository is archived.** From v1.0.0 the cards live in their own repositories:
> [graphic-entity-table-card](https://github.com/jgatringer/graphic-entity-table-card) and
> [graphic-multitab-card](https://github.com/jgatringer/graphic-multitab-card).
> To switch, remove "HA Cards" in the Marketplace, then install the cards you need. The card types stay the
> same, dashboards need no change.

![HA Cards – dashboard cards with a visual editor](docs/banner.png)

**English** | [Deutsch](README.de.md)

Custom Lovelace cards for Home Assistant in one package. Add one repository to the Marketplace (formerly
HACS) and all cards are available. Every card can be set up completely in a visual editor; that is what the
cards they are based on lack, hence the "Graphic" in their names. The editors speak English and German,
following the Home Assistant language (other languages fall back to English).

| Card | Type | Purpose |
|---|---|---|
| Graphic Entity Table Card | `custom:graphic-entity-table-card` | Table of entities, every value opens the history popup, with a visual editor |
| Graphic Multitab Card | `custom:graphic-multitab-card` | Tabs with any cards, nestable, with a visual editor |

## Installation

Settings → Marketplace → ⋮ → Custom repositories → `https://github.com/jgatringer/ha-cards`, type "Dashboard".
Then download "HA Cards" and reload the page (Ctrl/Cmd + Shift + R).

### Renamed in v0.4.0

Up to v0.3.1 the cards were called `custom:entity-table-card` and `custom:multitab-card`. From v0.4.0 on they
are `custom:graphic-entity-table-card` and `custom:graphic-multitab-card`; in existing dashboards only the
`type` has to change, the rest of the configuration stays the same.

## Graphic Entity Table Card

Compact overviews that would otherwise be built as a Markdown card with Jinja and HTML, such as the cell
voltages of several battery packs side by side. Edit them in the visual editor: columns as a list, rows as a
grid; clicking a cell opens its form (text, entity, several entities, factor, decimals, unit, colour rules,
state texts, highest/lowest value). In repeated rows the entity is a text field, because the entity picker does
not understand patterns like `{nn}`. Everything can also be written as YAML.

| Every value opens its history | Visual editor with live preview |
|---|---|
| ![Clicking a value opens the history popup](docs/entity-table-history.gif) | ![Editing a repeated row in the visual editor](docs/entity-table-editor.gif) |

### Example

```yaml
type: custom:graphic-entity-table-card
title: Battery
columns:
  - name: JK BMS
    width: 32%
  - name: Pack 1
    align: right
  - name: Pack 2
    align: right
rows:
  - cells:
      - SoC
      - entity: sensor.pack_1_soc
        precision: 0
      - entity: sensor.pack_2_soc
        precision: 0
  - cells:
      - Charging
      - entity: binary_sensor.pack_1_charging
        state_map: { "on": charging, "off": { text: blocked, color: red } }
      - entity: binary_sensor.pack_2_charging
        state_map: { "on": charging, "off": { text: blocked, color: red } }
  - separator: true
  - repeat: { from: 1, to: 16 }
    cells:
      - Cell {n}
      - entity: sensor.pack_1_cell_{nn}
        factor: 1000
        precision: 0
        unit: mV
        highlight: { max: red, min: "#3399ff" }
      - entity: sensor.pack_2_cell_{nn}
        factor: 1000
        precision: 0
        unit: mV
        highlight: { max: red, min: "#3399ff" }
```

### Configuration

| Key | Meaning |
|---|---|
| `title` | Card heading (optional) |
| `columns` | Columns: `name`, `align` (`left`/`right`/`center`), `width` (CSS). The first column is left-aligned by default, the others right-aligned. |
| `rows` | Rows, see below |
| `defaults` | Value options that apply to all cells (e.g. `precision: 1`) |

#### Rows

| Key | Meaning |
|---|---|
| `cells` | List of cells |
| `separator: true` | Divider across the full width |
| `repeat: { from, to }` | Repeat the row for n = from…to. In all texts `{n}` is replaced by n and `{nn}` by n with two digits. |

#### Cells

A cell is a text (`"SoC"`), empty (`null`) or an object:

| Key | Meaning |
|---|---|
| `entity` | Entity whose state is shown |
| `entities` | Several values in one cell, each clickable on its own. Entries are IDs or objects with their own value options. |
| `separator` | Separator between several values, default `/` |
| `text` | Fixed text; together with `entity` it is shown before the value |
| `align`, `colspan`, `small`, `bold` | Display |
| `highlight: { max, min }` | Repeated rows only: colour the highest and lowest value of the column |

#### Value options

Apply in a cell, in `entities` entries and in `defaults`.

| Key | Meaning |
|---|---|
| `attribute` | Show an attribute instead of the state |
| `factor` | Multiply the value, e.g. `1000` for V → mV |
| `precision` | Decimals |
| `unit` | Unit; `null` hides it. Without it, the entity's unit is used as long as no `factor` is set. |
| `color` | Fixed colour |
| `colors` | Colour rules, the first match wins: `{ from: 300, color: red }` (range `from` ≤ value < `to`, after `factor`) or `{ state: "off", color: red }` |
| `state_map` | Translate states: `{ "on": active, "": { text: none, color: null } }`. `color: null` removes a cell colour. |

Unavailable values are shown as `–`. Numbers are formatted in the language of the user interface.

## Graphic Multitab Card

Tabs with text and icon containing any cards, including another Graphic Multitab Card. Everything can be set
in the visual editor: add, move and delete tabs, name and icon, the card inside a tab with Home Assistant's
regular card editor, plus colours and sizes.

| Nested tabs | Visual editor with live preview |
|---|---|
| ![Switching between nested tabs](docs/multitab-tabs.gif) | ![Changing colours and tabs in the visual editor](docs/multitab-editor.gif) |

```yaml
type: custom:graphic-multitab-card
title: House status
icon: mdi:home-automation
remember: true
style:
  active_color: orange
  inactive_color: rgba(0, 102, 255, 0.8)
  font_size: 12px
  icon_size: 18px
  tab_height: 28px
  tab_padding: 2px
tabs:
  - label: Power
    icon: mdi:flash-outline
    card:
      type: custom:graphic-multitab-card
      tabs:
        - label: AC
          card: { type: energy-usage-graph }
        - label: DC
          card: { type: markdown, content: Battery }
  - label: Climate
    icon: mdi:heat-pump-outline
    card: { type: vertical-stack, cards: [] }
```

| Key | Meaning |
|---|---|
| `tabs` | List with `label`, `icon` and `card` |
| `title`, `icon` | Heading above the tabs (optional) |
| `default_tab` | Index of the tab that is open when the dashboard loads (default 0) |
| `remember` | Remember the last selected tab in the browser |
| `style.active_color` | Colour of the active tab (default: the theme's primary colour) |
| `style.inactive_color` | Colour of the other tabs |
| `style.font_size`, `style.icon_size`, `style.tab_height`, `style.tab_padding` | Sizes as CSS values |
| `style.compact` | Tabs only as wide as their content instead of spread across the full width |

### Switching from tabbed-card

The card reads the `custom:tabbed-card` format directly: `attributes.label`/`icon`, `styles` with the
`--mdc-…` variables, `options.defaultTabIndex` and `minWidth`. Changing `type` to `custom:graphic-multitab-card`
is enough. Saving the card in the visual editor writes the new format.

Cards that load their code lazily (e.g. the Sankey card) are recreated once loaded and receive the Home
Assistant state, so they do not stay empty.

The card editor inside a tab uses elements of the Home Assistant frontend (see Origin), just like the built-in
stack cards. This is not an official interface and may need an adjustment after a Home Assistant update.

## Origin

Both cards are new implementations. They copy no code, but they take the idea and configuration format of
the following:

| Card | Based on | What is taken over |
|---|---|---|
| Graphic Multitab Card | [kinghat/tabbed-card](https://github.com/kinghat/tabbed-card) (MIT) | The idea of the tab card and its YAML format (`tabs`, `attributes.label/icon`, `styles` with `--mdc-*` variables, `options.defaultTabIndex`), so existing configurations keep working. New: visual editor, own shorter format, lazy-loaded cards without an extra script. |
| Graphic Entity Table Card | Home Assistant's [Markdown card](https://www.home-assistant.io/dashboards/markdown/) with an HTML table and Jinja templates | The layout of the table (columns, rows, repeated rows for cells 1–16, colours for highest and lowest value). New: every value opens the history popup, visual editor instead of templates. |

The card editor inside a Graphic Multitab Card tab uses elements of the Home Assistant frontend
([home-assistant/frontend](https://github.com/home-assistant/frontend), Apache-2.0): `hui-card-element-editor`
and `hui-card-picker`. They are loaded from Home Assistant at runtime and are not bundled.

## Translations

The editor texts live in `src/i18n.ts`, one block per language. English is the reference; a test checks that
every language has the same keys and placeholders. To add a language, copy the `de` block, translate it and
register it in `translations`.

## Development

```sh
npm install
npm test        # Vitest
npm run typecheck
npm run build   # dist/ha-cards.js
```

## License

MIT
