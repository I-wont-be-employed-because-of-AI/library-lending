import type { BookStatus } from '../types/book';

interface StatusBadgeProps {
  status: BookStatus;
}

export default function StatusBadge({ status }: StatusBadgeProps) {
  const label = status === 'available' ? 'Available' : 'Borrowed';
  return <span className={`badge badge-${status}`}>{label}</span>;
}