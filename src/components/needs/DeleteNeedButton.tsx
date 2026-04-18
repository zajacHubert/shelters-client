'use client';

import { useRouter } from 'next/navigation';
import { useDeleteNeed } from '@/hooks/needs';
import styles from './NeedCard.module.css';

export function DeleteNeedButton({ id }: { id: string }) {
  const router = useRouter();
  const deleteMutation = useDeleteNeed();

  const handleDelete = () => {
    if (!confirm('Czy na pewno chcesz usunąć tę potrzebę?')) return;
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
