'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { NeedCard } from '@/components/needs/NeedCard';
import { useDeleteShelter } from '@/hooks/shelters';
import { useDeleteNeed } from '@/hooks/needs';
import type { Need, Shelter } from '@/types/api';
import styles from './page.module.css';

interface ShelterDetailClientProps {
  shelter: Shelter;
  needs: Need[];
}

export function ShelterDetailClient({
  shelter,
  needs,
}: ShelterDetailClientProps) {
  const router = useRouter();
  const deleteShelter = useDeleteShelter();
  const deleteNeed = useDeleteNeed();

  const handleDeleteShelter = () => {
    if (!confirm('Czy na pewno chcesz usunąć to schronisko?')) return;
    deleteShelter.mutate(shelter.id, {
      onSuccess: () => router.push('/shelters'),
    });
  };

  const handleDeleteNeed = (needId: string) => {
    if (!confirm('Czy na pewno chcesz usunąć tę potrzebę?')) return;
    deleteNeed.mutate(needId);
  };

  const addr = shelter.address;
  const delAddr = shelter.deliveryAddress;

  return (
    <div className={styles.container}>
      <div className={styles.pageHeader}>
        <div>
          <Link href='/shelters' className={styles.back}>
            ← Schroniska
          </Link>
          <h1 className={styles.title}>{shelter.name}</h1>
        </div>
        <div className={styles.actions}>
          <Link
            href={`/shelters/${shelter.id}/edit`}
            className={styles.editBtn}
          >
            Edytuj
          </Link>
          <button
            type='button'
            onClick={handleDeleteShelter}
            className={styles.deleteBtn}
          >
            Usuń
          </button>
        </div>
      </div>

      <div className={styles.infoGrid}>
        <section className={styles.infoCard}>
          <h2 className={styles.sectionTitle}>Dane kontaktowe</h2>
          <p>📞 {shelter.phoneNumber}</p>
        </section>

        <section className={styles.infoCard}>
          <h2 className={styles.sectionTitle}>Adres</h2>
          <address className={styles.address}>
            {addr.street} {addr.houseNumber}
            {addr.apartmentNumber ? `/${addr.apartmentNumber}` : ''}
            <br />
            {addr.postalCode} {addr.city}
          </address>
        </section>

        <section className={styles.infoCard}>
          <h2 className={styles.sectionTitle}>Adres dostawy</h2>
          {shelter.deliverySameAsAddress ? (
            <p className={styles.same}>Taki sam jak adres</p>
          ) : (
            <address className={styles.address}>
              {delAddr.street} {delAddr.houseNumber}
              {delAddr.apartmentNumber ? `/${delAddr.apartmentNumber}` : ''}
              <br />
              {delAddr.postalCode} {delAddr.city}
            </address>
          )}
        </section>
      </div>

      <div className={styles.needsSection}>
        <div className={styles.needsHeader}>
          <h2 className={styles.sectionTitle}>Potrzeby ({needs.length})</h2>
          <Link
            href={`/needs/new?shelterId=${shelter.id}`}
            className={styles.addNeedBtn}
          >
            + Dodaj potrzebę
          </Link>
        </div>

        {needs.length === 0 ? (
          <p className={styles.info}>Brak potrzeb dla tego schroniska.</p>
        ) : (
          <div className={styles.needsGrid}>
            {needs.map((need) => (
              <NeedCard key={need.id} need={need} onDelete={handleDeleteNeed} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
