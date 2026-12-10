import { describe, expect, it } from 'vitest';
import '../../src/entity-table/entity-table-card';
import type { EntityTableCard } from '../../src/entity-table/entity-table-card';
import type { Hass } from '../../src/entity-table/types';

const hass: Hass = {
  locale: { language: 'de' },
  states: {
    'sensor.soc': { entity_id: 'sensor.soc', state: '99', attributes: { unit_of_measurement: '%', friendly_name: 'SoC' } },
  },
};

async function mount(): Promise<EntityTableCard> {
  const card = document.createElement('graphic-entity-table-card') as EntityTableCard;
  card.setConfig({
    type: 'custom:graphic-entity-table-card',
    columns: [{ name: 'Name' }, { name: 'Wert' }],
    rows: [{ cells: ['SoC', { entity: 'sensor.soc' }] }],
  });
  card.hass = hass;
  document.body.appendChild(card);
  await card.updateComplete;
  return card;
}

describe('graphic-entity-table-card', () => {
  it('zeigt Wert und Einheit', async () => {
    const card = await mount();
    const cell = card.shadowRoot!.querySelectorAll('tbody td')[1];
    expect(cell.textContent?.replace(/[ \t\n]+/g, ' ').trim()).toBe('99 %');
  });

  it('öffnet beim Klick das Verlaufs-Popup der Entität', async () => {
    const card = await mount();
    let opened: string | undefined;
    card.addEventListener('hass-more-info', (event) => {
      opened = (event as CustomEvent<{ entityId: string }>).detail.entityId;
    });
    (card.shadowRoot!.querySelector('.value') as HTMLElement).click();
    expect(opened).toBe('sensor.soc');
  });

  it('lehnt ungültige Konfiguration ab', () => {
    const card = document.createElement('graphic-entity-table-card') as EntityTableCard;
    expect(() => card.setConfig({ type: 'x', columns: [], rows: [] })).toThrow(/columns/);
  });
});
