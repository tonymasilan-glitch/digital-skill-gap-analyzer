export function formatDate(dateStr) {
  if (!dateStr) return 'N/A';
  const d = new Date(dateStr);
  if (Number.isNaN(d.getTime())) return dateStr;
  return d.toLocaleDateString('en-IN', {
    year: 'numeric',
    month: 'short',
    day: 'numeric'
  });
}

export function formatPercent(val) {
  if (val === null || val === undefined) return 'Not Assessed';
  return `${Number(val).toFixed(1)}%`;
}
