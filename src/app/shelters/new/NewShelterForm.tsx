'use client';

import { useRouter } from 'next/navigation';
import { ShelterForm, ShelterFormValues } from '@/components/forms/ShelterForm';
import { useCreateShelter } from '@/hooks/shelters';
import formStyles from '@/components/forms/Form.module.css';

export function NewShelterForm() {
  const router = useRouter();
  const createMutation = useCreateShelter();

  const handleSubmit = async (values: ShelterFormValues) => {
    await createMutation.mutateAsync({
      name: values.name,
      phoneNumber: values.phoneNumber,
      address: values.address,
      deliverySameAsAddress: values.deliverySameAsAddress,
      deliveryAddress: values.deliverySameAsAddress
        ? undefined
        : values.deliveryAddress,
    });
    router.push('/shelters');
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
      <ShelterForm onSubmit={handleSubmit} submitLabel='Dodaj schronisko' />
    </>
  );
}
