import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { createMemoryRepository } from '../src/repositories/memory.js';

describe('memory repository', () => {
  it('inserts and retrieves an event', async () => {
    const repository = createMemoryRepository();

    const event = {
      id: 'event-1',
      title: 'Backend Meetup',
      status: 'draft',
    };

    await repository.insertEvent(event);

    const result = await repository.findEvent('event-1');

    assert.deepEqual(result, event);
  });

  it('returns undefined when an event does not exist', async () => {
    const repository = createMemoryRepository();

    const result = await repository.findEvent('missing');

    assert.equal(result, undefined);
  });

  it('returns a copy instead of exposing stored data', async () => {
    const repository = createMemoryRepository();

    await repository.insertEvent({
      id: 'event-1',
      title: 'Backend Meetup',
    });

    const result = await repository.findEvent('event-1');
    result.title = 'Changed title';

    const storedEvent = await repository.findEvent('event-1');

    assert.equal(storedEvent.title, 'Backend Meetup');
  });

  it('inserts and retrieves a booking by reference', async () => {
    const repository = createMemoryRepository();

    const booking = {
      id: 'booking-1',
      reference: 'BK1001',
      status: 'pending',
    };

    await repository.insertBooking(booking);

    const result = await repository.findBookingByReference('BK1001');

    assert.deepEqual(result, booking);
  });

  it('returns tiers belonging to a specific event', async () => {
    const repository = createMemoryRepository();

    await repository.insertTier({
      id: 'tier-1',
      eventId: 'event-1',
      name: 'Regular',
    });

    await repository.insertTier({
      id: 'tier-2',
      eventId: 'event-2',
      name: 'VIP',
    });

    const result = await repository.listTiersForEvent('event-1');

    assert.equal(result.length, 1);
    assert.equal(result[0].name, 'Regular');
  });
});