'use client';

import { Formik, Form, Field, getIn } from 'formik';
import * as Yup from 'yup';
import type { Shelter } from '@/types/api';
import styles from './Form.module.css';

const addressSchema = Yup.object({
  postalCode: Yup.string().required('Kod pocztowy jest wymagany'),
  city: Yup.string().required('Miasto jest wymagane'),
  street: Yup.string().required('Ulica jest wymagana'),
  houseNumber: Yup.string().required('Numer domu jest wymagany'),
  apartmentNumber: Yup.string(),
});

const validationSchema = Yup.object({
  name: Yup.string().required('Nazwa jest wymagana'),
  phoneNumber: Yup.string().required('Numer telefonu jest wymagany'),
  address: addressSchema.required(),
  deliverySameAsAddress: Yup.boolean().required(),
  deliveryAddress: Yup.object({
    postalCode: Yup.string(),
    city: Yup.string(),
    street: Yup.string(),
    houseNumber: Yup.string(),
    apartmentNumber: Yup.string(),
  }).when('deliverySameAsAddress', {
    is: false,
    then: (schema) =>
      schema.shape({
        postalCode: Yup.string().required('Kod pocztowy jest wymagany'),
        city: Yup.string().required('Miasto jest wymagane'),
        street: Yup.string().required('Ulica jest wymagana'),
        houseNumber: Yup.string().required('Numer domu jest wymagany'),
      }),
  }),
});

type AddressValues = {
  postalCode: string;
  city: string;
  street: string;
  houseNumber: string;
  apartmentNumber: string;
};

export type ShelterFormValues = {
  name: string;
  phoneNumber: string;
  address: AddressValues;
  deliverySameAsAddress: boolean;
  deliveryAddress: AddressValues;
};

const EMPTY_ADDRESS: AddressValues = {
  postalCode: '',
  city: '',
  street: '',
  houseNumber: '',
  apartmentNumber: '',
};

const DEFAULTS: ShelterFormValues = {
  name: '',
  phoneNumber: '',
  address: { ...EMPTY_ADDRESS },
  deliverySameAsAddress: true,
  deliveryAddress: { ...EMPTY_ADDRESS },
};

type ShelterFormDefaults = Partial<Omit<Shelter, 'id' | 'createdAt' | 'updatedAt' | 'needs'>>;

interface ShelterFormProps {
  defaultValues?: ShelterFormDefaults;
  onSubmit: (values: ShelterFormValues) => Promise<void>;
  submitLabel?: string;
}

function AddressSection({
  prefix,
  legend,
  errors,
  touched,
}: {
  prefix: 'address' | 'deliveryAddress';
  legend: string;
  errors: object;
  touched: object;
}) {
  const fieldError = (field: string) => {
    const t = getIn(touched, `${prefix}.${field}`);
    const e = getIn(errors, `${prefix}.${field}`);
    return t && e ? <p className={styles.fieldError}>{e}</p> : null;
  };

  return (
    <fieldset className={styles.fieldset}>
      <legend className={styles.legend}>{legend}</legend>
      <div className={styles.row}>
        <div className={styles.field}>
          <label className={styles.label} htmlFor={`${prefix}.street`}>Ulica *</label>
          <Field id={`${prefix}.street`} name={`${prefix}.street`} type="text" className={styles.input} />
          {fieldError('street')}
        </div>
        <div className={styles.field}>
          <label className={styles.label} htmlFor={`${prefix}.houseNumber`}>Nr domu *</label>
          <Field id={`${prefix}.houseNumber`} name={`${prefix}.houseNumber`} type="text" className={styles.input} />
          {fieldError('houseNumber')}
        </div>
        <div className={styles.field}>
          <label className={styles.label} htmlFor={`${prefix}.apartmentNumber`}>Nr mieszkania</label>
          <Field id={`${prefix}.apartmentNumber`} name={`${prefix}.apartmentNumber`} type="text" className={styles.input} />
        </div>
      </div>
      <div className={styles.row}>
        <div className={styles.field}>
          <label className={styles.label} htmlFor={`${prefix}.postalCode`}>Kod pocztowy *</label>
          <Field id={`${prefix}.postalCode`} name={`${prefix}.postalCode`} type="text" className={styles.input} />
          {fieldError('postalCode')}
        </div>
        <div className={styles.field}>
          <label className={styles.label} htmlFor={`${prefix}.city`}>Miasto *</label>
          <Field id={`${prefix}.city`} name={`${prefix}.city`} type="text" className={styles.input} />
          {fieldError('city')}
        </div>
      </div>
    </fieldset>
  );
}

function toFormValues(defaults: ShelterFormDefaults): ShelterFormValues {
  return {
    name: defaults.name ?? '',
    phoneNumber: defaults.phoneNumber ?? '',
    address: {
      postalCode: defaults.address?.postalCode ?? '',
      city: defaults.address?.city ?? '',
      street: defaults.address?.street ?? '',
      houseNumber: defaults.address?.houseNumber ?? '',
      apartmentNumber: defaults.address?.apartmentNumber ?? '',
    },
    deliverySameAsAddress: defaults.deliverySameAsAddress ?? true,
    deliveryAddress: {
      postalCode: defaults.deliveryAddress?.postalCode ?? '',
      city: defaults.deliveryAddress?.city ?? '',
      street: defaults.deliveryAddress?.street ?? '',
      houseNumber: defaults.deliveryAddress?.houseNumber ?? '',
      apartmentNumber: defaults.deliveryAddress?.apartmentNumber ?? '',
    },
  };
}

export function ShelterForm({ defaultValues, onSubmit, submitLabel = 'Zapisz' }: ShelterFormProps) {
  const initialValues = defaultValues ? toFormValues(defaultValues) : DEFAULTS;

  return (
    <Formik
      initialValues={initialValues}
      validationSchema={validationSchema}
      onSubmit={onSubmit}
      enableReinitialize
    >
      {({ values, isSubmitting, errors, touched }) => (
        <Form className={styles.form} noValidate>
          <div className={styles.field}>
            <label className={styles.label} htmlFor="name">Nazwa *</label>
            <Field id="name" name="name" type="text" className={styles.input} />
            {touched.name && errors.name && <p className={styles.fieldError}>{errors.name}</p>}
          </div>

          <div className={styles.field}>
            <label className={styles.label} htmlFor="phoneNumber">Numer telefonu *</label>
            <Field id="phoneNumber" name="phoneNumber" type="tel" className={styles.input} />
            {touched.phoneNumber && errors.phoneNumber && <p className={styles.fieldError}>{errors.phoneNumber}</p>}
          </div>

          <AddressSection prefix="address" legend="Adres" errors={errors} touched={touched} />

          <div className={styles.checkboxField}>
            <Field id="deliverySameAsAddress" name="deliverySameAsAddress" type="checkbox" className={styles.checkbox} />
            <label htmlFor="deliverySameAsAddress" className={styles.checkboxLabel}>
              Adres dostawy taki sam jak adres
            </label>
          </div>

          {!values.deliverySameAsAddress && (
            <AddressSection prefix="deliveryAddress" legend="Adres dostawy" errors={errors} touched={touched} />
          )}

          <div className={styles.actions}>
            <button type="submit" className={styles.submitBtn} disabled={isSubmitting}>
              {isSubmitting ? 'Zapisywanie...' : submitLabel}
            </button>
          </div>
        </Form>
      )}
    </Formik>
  );
}
