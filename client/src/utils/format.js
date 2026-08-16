export function formatPrice(rupees) {
  if (rupees == null) return '\u2014';
  return `Rs ${rupees.toLocaleString('en-PK')}`;
}

export function formatDate(timestamp) {
  return new Date(timestamp).toLocaleString('en-PK', {
    day: 'numeric',
    month: 'short',
    hour: 'numeric',
    minute: '2-digit'
  });
}

export const STATUS_META = {
  searching: { label: 'Finding help', tone: 'amber' },
  matched: { label: 'Matched', tone: 'amber' },
  arriving: { label: 'On the way', tone: 'amber' },
  arrived: { label: 'Arrived', tone: 'amber' },
  in_progress: { label: 'In progress', tone: 'amber' },
  completed: { label: 'Completed', tone: 'green' },
  cancelled: { label: 'Cancelled', tone: 'gray' },
  no_helpers_available: { label: 'No helpers available', tone: 'red' }
};
