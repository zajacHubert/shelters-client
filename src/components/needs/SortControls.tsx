'use client';

import { useRouter } from 'next/navigation';
import type { NeedSortBy, SortOrder } from '@/types/api';
import styles from './SortControls.module.css';

const SORT_OPTIONS: { value: NeedSortBy; label: string }[] = [
  { value: 'createdAt', label: 'Data dodania' },
  { value: 'status', label: 'Status' },
  { value: 'title', label: 'Tytuł' },
  { value: 'shelterName', label: 'Schronisko' },
];

interface SortControlsProps {
  sortBy: NeedSortBy;
  sortOrder: SortOrder;
}

export function SortControls({ sortBy, sortOrder }: SortControlsProps) {
  const router = useRouter();

  const navigate = (newSortBy: NeedSortBy, newSortOrder: SortOrder) => {
    const params = new URLSearchParams({
      sortBy: newSortBy,
      sortOrder: newSortOrder,
      page: '1',
    });
    router.push(`?${params.toString()}`);
  };

  return (
    <div className={styles.controls}>
      <label className={styles.label}>
        Sortuj wg:
        <select
          value={sortBy}
          onChange={(e) => navigate(e.target.value as NeedSortBy, sortOrder)}
          className={styles.select}
        >
          {SORT_OPTIONS.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
      </label>

      <div className={styles.orderBtns}>
        <button
          type='button'
          onClick={() => navigate(sortBy, 'ASC')}
          className={`${styles.orderBtn} ${sortOrder === 'ASC' ? styles.active : ''}`}
        >
          ↑ Rosnąco
        </button>
        <button
          type='button'
          onClick={() => navigate(sortBy, 'DESC')}
          className={`${styles.orderBtn} ${sortOrder === 'DESC' ? styles.active : ''}`}
        >
          ↓ Malejąco
        </button>
      </div>
    </div>
  );
}
