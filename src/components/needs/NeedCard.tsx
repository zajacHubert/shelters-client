import Link from 'next/link';
import type { Need, NeedStatus } from '@/types/api';
import styles from './NeedCard.module.css';
import { DeleteNeedButton } from './DeleteNeedButton';

const STATUS_LABELS: Record<NeedStatus, string> = {
  urgent: 'Pilne',
  moderate: 'Umiarkowane',
  no_rush: 'Niepalące',
};

const STATUS_CLASSES: Record<NeedStatus, string> = {
  urgent: styles.statusUrgent,
  moderate: styles.statusModerate,
  no_rush: styles.statusNoRush,
};

interface NeedCardProps {
  need: Need;
}

export function NeedCard({ need }: NeedCardProps) {
  return (
    <article className={styles.card}>
      <div className={styles.header}>
        <span className={`${styles.status} ${STATUS_CLASSES[need.status]}`}>
          {STATUS_LABELS[need.status]}
        </span>
        {need.quantity !== undefined && (
          <span className={styles.quantity}>Ilość: {need.quantity}</span>
        )}
      </div>

      <h3 className={styles.title}>{need.title}</h3>

      {need.description && (
        <p className={styles.description}>{need.description}</p>
      )}

      <div className={styles.shelter}>
        <Link
          href={`/shelters/${need.shelterId}`}
          className={styles.shelterLink}
        >
          🏠 {need.shelter?.name ?? need.shelterId}
        </Link>
      </div>

      <div className={styles.footer}>
        {need.purchaseLink && (
          <a
            href={need.purchaseLink}
            target='_blank'
            rel='noopener noreferrer'
            className={styles.buyLink}
          >
            Kup teraz →
          </a>
        )}
        <div className={styles.actions}>
          <Link href={`/needs/${need.id}/edit`} className={styles.editBtn}>
            Edytuj
          </Link>
          <DeleteNeedButton id={need.id} />
        </div>
      </div>
    </article>
  );
}
