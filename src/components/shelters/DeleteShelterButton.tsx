'use client';

import { useRouter } from 'next/navigation';
import { useDeleteShelter } from '@/hooks/shelters';
import styles from './ShelterCard.module.css';

export function DeleteShelterButton({ id }: { id: string }) {
  const router = useRouter();
  const deleteMutation = useDeleteShelter();

  const handleDelete = () => {
    if (!confirm('Czy na pewno chcesz usunąć to schronisko?')) return;
    deleteMutation.mutate(id, {
      onSuccess: () => router.refresh(),
    });
  };

  return (
    <button onClick={handleDelete} className={styles.deleteBtn} type='button'>
      Usuń
    </button>
  );
}
