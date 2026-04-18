'use client';

import { useRouter } from 'next/navigation';
import { NeedForm, NeedFormValues } from '@/components/forms/NeedForm';
import { useUpdateNeed } from '@/hooks/needs';
import type { Need, Shelter } from '@/types/api';
import formStyles from '@/components/forms/Form.module.css';

interface EditNeedFormProps {
  need: Need;
  shelters: Shelter[];
}

export function EditNeedForm({ need, shelters }: EditNeedFormProps) {
  const router = useRouter();
  const updateMutation = useUpdateNeed(need.id);

  const handleSubmit = async (values: NeedFormValues) => {
    await updateMutation.mutateAsync({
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
      {updateMutation.isError && (
        <p className={formStyles.error}>
          Błąd:{' '}
          {updateMutation.error instanceof Error
            ? updateMutation.error.message
            : 'Nieznany błąd'}
        </p>
      )}
      <NeedForm
        shelters={shelters}
        initialValues={{
          title: need.title,
          description: need.description ?? '',
          imageUrl: need.imageUrl ?? '',
          purchaseLink: need.purchaseLink ?? '',
          quantity: need.quantity ?? '',
          status: need.status,
          shelterId: need.shelterId,
        }}
        onSubmit={handleSubmit}
        submitLabel='Zapisz zmiany'
      />
    </>
  );
}
