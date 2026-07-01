import assert from 'node:assert/strict';
import test from 'node:test';

import {
  filterUpcomingEvents,
  formatEventDateBadge,
  getEventHref,
  sortEventsByDate,
} from '../src/lib/events.js';

const sampleEvents = [
  {
    id: 'past',
    data: {
      title: 'Past Talk',
      date: new Date('2026-06-29T20:00:00.000Z'),
      venue: 'Old Hall',
      type: 'Talk',
      isFree: true,
      isOnline: false,
    },
  },
  {
    id: 'online-show',
    data: {
      title: 'Online New Media Night',
      date: new Date('2026-07-02T18:30:00.000Z'),
      venue: 'Stream',
      type: 'Online',
      isFree: false,
      isOnline: true,
    },
  },
  {
    id: 'free-market',
    data: {
      title: 'Design Market',
      date: new Date('2026-07-04T11:00:00.000Z'),
      venue: 'Atrium',
      type: 'Market',
      isFree: true,
      isOnline: false,
    },
  },
];

test('filterUpcomingEvents hides past events and applies search and filter params', () => {
  const result = filterUpcomingEvents(sampleEvents, {
    now: new Date('2026-07-01T09:00:00.000Z'),
    filter: 'free',
    query: 'market',
  });

  assert.deepEqual(
    result.map((event) => event.id),
    ['free-market'],
  );
});

test('filterUpcomingEvents supports online filter', () => {
  const result = filterUpcomingEvents(sampleEvents, {
    now: new Date('2026-07-01T09:00:00.000Z'),
    filter: 'online',
    query: '',
  });

  assert.deepEqual(
    result.map((event) => event.id),
    ['online-show'],
  );
});

test('sortEventsByDate returns soonest event first', () => {
  const result = sortEventsByDate([sampleEvents[2], sampleEvents[1]]);

  assert.deepEqual(
    result.map((event) => event.id),
    ['online-show', 'free-market'],
  );
});

test('formatEventDateBadge formats compact editorial date parts', () => {
  assert.deepEqual(formatEventDateBadge(new Date('2026-07-04T11:00:00.000Z')), {
    day: '04',
    month: 'Jul',
  });
});

test('getEventHref returns the event detail route', () => {
  assert.equal(getEventHref('design-market'), '/events/design-market/');
});
