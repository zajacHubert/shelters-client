import Link from 'next/link';
import type { Shelter } from '@/types/api';
import styles from './ShelterCard.module.css';
import { DeleteShelterButton } from './DeleteShelterButton';

interface ShelterCardProps {
  shelter: Shelter;
}

export function ShelterCard({ shelter }: ShelterCardProps) {
  const { address } = shelter;
  return (
    <article className={styles.card}>
      <h3 className={styles.name}>{shelter.name}</h3>
      <p className={styles.phone}>📞 {shelter.phoneNumber}</p>
      <address className={styles.address}>
        {address.street} {address.houseNumber}
        {address.apartmentNumber ? `/${address.apartmentNumber}` : ''},{' '}
        {address.postalCode} {address.city}
      </address>
      <div className={styles.footer}>
        <Link href={`/shelters/${shelter.id}`} className={styles.detailBtn}>
          Szczegóły
        </Link>
        <div className={styles.actions}>
          <Link
            href={`/shelters/${shelter.id}/edit`}
            className={styles.editBtn}
          >
            Edytuj
          </Link>
          <DeleteShelterButton id={shelter.id} />
        </div>
      </div>
    </article>
  );
}
