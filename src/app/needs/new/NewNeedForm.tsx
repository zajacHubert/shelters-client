'use client';

import { useRouter } from 'next/navigation';
import { NeedForm, NeedFormValues } from '@/components/forms/NeedForm';
import { useCreateNeed } from '@/hooks/needs';
import type { Shelter } from '@/types/api';
import formStyles from '@/components/forms/Form.module.css';

interface NewNeedFormProps {
  shelters: Shelter[];
  preselectedShelterId?: string;
}

export function NewNeedForm({
  shelters,
  preselectedShelterId,
}: NewNeedFormProps) {
  const router = useRouter();
  const createMutation = useCreateNeed();

  const handleSubmit = async (values: NeedFormValues) => {
    await createMutation.mutateAsync({
      title: values.title,
      description: values.description || undefined,
      imageUrl: values.imageUrl || undefined,
      purchaseLink: values.purchaseLink || undefined,
      quantity: values.quantity !== '' ? Number(values.quantity) : undefined,
      status: values.status,
      shelterId: values.shelterId,
    });
    router.push('/');
  };

  return (
    <>
      {createMutation.isError && (
        <p className={formStyles.error}>
          Błąd:{' '}
          {createMutation.error instanceof Error
            ? createMutation.error.message
            : 'Nieznany błąd'}
        </p>
      )}
      <NeedForm
        shelters={shelters}
        initialValues={{ shelterId: preselectedShelterId ?? '' }}
        onSubmit={handleSubmit}
        submitLabel='Dodaj potrzebę'
      />
    </>
  );
}
