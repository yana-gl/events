export const EVENT_FILTERS = [
  { label: 'Все', value: 'all' },
  { label: 'Сегодня', value: 'today' },
  { label: 'Выходные', value: 'weekend' },
  { label: 'Бесплатно', value: 'free' },
  { label: 'Онлайн', value: 'online' },
];

export function sortEventsByDate(events) {
  return [...events].sort((a, b) => a.data.date.getTime() - b.data.date.getTime());
}

export function filterUpcomingEvents(events, options = {}) {
  const now = options.now ?? new Date();
  const filter = options.filter ?? 'all';
  const query = normalizeSearch(options.query ?? '');

  return sortEventsByDate(events).filter((event) => {
    if (event.data.date < startOfDay(now)) {
      return false;
    }

    if (!matchesFilter(event, filter, now)) {
      return false;
    }

    if (!query) {
      return true;
    }

    return searchableText(event).includes(query);
  });
}

export function getEventHref(slug) {
  return `/events/${slug}/`;
}

export function formatEventDateBadge(date) {
  return {
    day: new Intl.DateTimeFormat('en-US', { day: '2-digit' }).format(date),
    month: new Intl.DateTimeFormat('en-US', { month: 'short' }).format(date),
  };
}

export function formatEventDateLine(date) {
  return new Intl.DateTimeFormat('ru-RU', {
    day: 'numeric',
    month: 'long',
    weekday: 'long',
  }).format(date);
}

function matchesFilter(event, filter, now) {
  if (filter === 'today') {
    return isSameDay(event.data.date, now);
  }

  if (filter === 'weekend') {
    const day = event.data.date.getDay();
    return day === 0 || day === 6;
  }

  if (filter === 'free') {
    return event.data.isFree;
  }

  if (filter === 'online') {
    return event.data.isOnline;
  }

  return true;
}

function searchableText(event) {
  return normalizeSearch(
    [
      event.data.title,
      event.data.description,
      event.data.venue,
      event.data.type,
      event.data.price,
    ].join(' '),
  );
}

function normalizeSearch(value) {
  return value.trim().toLowerCase();
}

function startOfDay(date) {
  const result = new Date(date);
  result.setHours(0, 0, 0, 0);
  return result;
}

function isSameDay(left, right) {
  return (
    left.getFullYear() === right.getFullYear() &&
    left.getMonth() === right.getMonth() &&
    left.getDate() === right.getDate()
  );
}
