import Link from 'next/link';
import { NeedCard } from '@/components/needs/NeedCard';
import { SortControls } from '@/components/needs/SortControls';
import type { Need, NeedSortBy, PaginatedResult, SortOrder } from '@/types/api';
import styles from '../page.module.css';

interface NeedsContentProps {
  data: PaginatedResult<Need>;
  sortBy: NeedSortBy;
  sortOrder: SortOrder;
  page: number;
}

export function NeedsContent({
  data,
  sortBy,
  sortOrder,
  page,
}: NeedsContentProps) {
  const buildPageUrl = (targetPage: number) => {
    const params = new URLSearchParams({
      sortBy,
      sortOrder,
      page: String(targetPage),
    });
    return `?${params.toString()}`;
  };

  return (
    <div className={styles.container}>
      <div className={styles.pageHeader}>
        <h1 className={styles.title}>Potrzeby schronisk</h1>
        <Link href='/needs/new' className={styles.addBtn}>
          + Dodaj potrzebę
        </Link>
      </div>

      <div className={styles.toolbar}>
        <SortControls sortBy={sortBy} sortOrder={sortOrder} />
        <span className={styles.total}>Łącznie: {data.meta.total}</span>
      </div>

      {data.data.length === 0 && (
        <p className={styles.info}>Brak potrzeb. Dodaj pierwszą!</p>
      )}

      {data.data.length > 0 && (
        <>
          <div className={styles.grid}>
            {data.data.map((need) => (
              <NeedCard key={need.id} need={need} />
            ))}
          </div>

          {data.meta.totalPages > 1 && (
            <div className={styles.pagination}>
              {page > 1 ? (
                <Link href={buildPageUrl(page - 1)} className={styles.pageBtn}>
                  ← Poprzednia
                </Link>
              ) : (
                <span className={`${styles.pageBtn} ${styles.pageBtnDisabled}`}>
                  ← Poprzednia
                </span>
              )}
              <span className={styles.pageInfo}>
                {page} / {data.meta.totalPages}
              </span>
              {page < data.meta.totalPages ? (
                <Link href={buildPageUrl(page + 1)} className={styles.pageBtn}>
                  Następna →
                </Link>
              ) : (
                <span className={`${styles.pageBtn} ${styles.pageBtnDisabled}`}>
                  Następna →
                </span>
              )}
            </div>
          )}
        </>
      )}
    </div>
  );
}
