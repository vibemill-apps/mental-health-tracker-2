export function trendArrow(change: number, direction: 'up' | 'down'): string {
  if (direction === 'up') return '↑';
  return '↓';
}

export function formatDate(dateStr: string): string {
  const [year, month] = dateStr.split('-');
  const months = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
  return `${months[parseInt(month)-1]} ${year}`;
}
