'use client';

import { useRouter } from 'next/navigation';
import { ShelterForm, ShelterFormValues } from '@/components/forms/ShelterForm';
import { useUpdateShelter } from '@/hooks/shelters';
import type { Shelter } from '@/types/api';
import formStyles from '@/components/forms/Form.module.css';

interface EditShelterFormProps {
  shelter: Shelter;
}

export function EditShelterForm({ shelter }: EditShelterFormProps) {
  const router = useRouter();
  const updateMutation = useUpdateShelter(shelter.id);

  const handleSubmit = async (values: ShelterFormValues) => {
    await updateMutation.mutateAsync({
      name: values.name,
      phoneNumber: values.phoneNumber,
      address: values.address,
      deliverySameAsAddress: values.deliverySameAsAddress,
      deliveryAddress: values.deliverySameAsAddress
        ? undefined
        : values.deliveryAddress,
    });
    router.push(`/shelters/${shelter.id}`);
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
      <ShelterForm
        defaultValues={shelter}
        onSubmit={handleSubmit}
        submitLabel='Zapisz zmiany'
      />
    </>
  );
}
