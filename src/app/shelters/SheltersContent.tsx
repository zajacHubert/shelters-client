import Link from 'next/link';
import { ShelterCard } from '@/components/shelters/ShelterCard';
import type { PaginatedResult, Shelter } from '@/types/api';
import styles from './page.module.css';

interface SheltersContentProps {
  data: PaginatedResult<Shelter>;
  page: number;
}

export function SheltersContent({ data, page }: SheltersContentProps) {
  const buildPageUrl = (targetPage: number) => `?page=${targetPage}`;

  return (
    <div className={styles.container}>
      <div className={styles.pageHeader}>
        <h1 className={styles.title}>Schroniska</h1>
        <Link href='/shelters/new' className={styles.addBtn}>
          + Dodaj schronisko
        </Link>
      </div>

      {data.data.length === 0 && (
        <p className={styles.info}>Brak schronisk. Dodaj pierwsze!</p>
      )}

      {data.data.length > 0 && (
        <>
          <div className={styles.grid}>
            {data.data.map((shelter) => (
              <ShelterCard key={shelter.id} shelter={shelter} />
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
