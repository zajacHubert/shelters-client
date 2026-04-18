'use client';

import { Formik, Form, Field } from 'formik';
import * as Yup from 'yup';
import type { NeedStatus, Shelter } from '@/types/api';
import styles from './Form.module.css';

export type NeedFormValues = {
  title: string;
  description: string;
  imageUrl: string;
  purchaseLink: string;
  quantity: number | '';
  status: NeedStatus;
  shelterId: string;
};

const STATUS_OPTIONS: { value: NeedStatus; label: string }[] = [
  { value: 'urgent', label: 'Pilne' },
  { value: 'moderate', label: 'Umiarkowane' },
  { value: 'no_rush', label: 'Niepalące' },
];

const validationSchema = Yup.object({
  title: Yup.string().required('Tytuł jest wymagany'),
  description: Yup.string(),
  imageUrl: Yup.string().url('Nieprawidłowy URL'),
  purchaseLink: Yup.string().url('Nieprawidłowy URL'),
  quantity: Yup.number()
    .integer('Musi być liczbą całkowitą')
    .min(1, 'Musi być większa od 0')
    .optional()
    .transform((v, orig) => (orig === '' ? undefined : v)),
  status: Yup.string()
    .oneOf<NeedStatus>(['urgent', 'moderate', 'no_rush'])
    .required('Status jest wymagany'),
  shelterId: Yup.string().required('Wybierz schronisko'),
});

const DEFAULTS: NeedFormValues = {
  title: '',
  description: '',
  imageUrl: '',
  purchaseLink: '',
  quantity: '',
  status: 'moderate',
  shelterId: '',
};

interface NeedFormProps {
  initialValues?: Partial<NeedFormValues>;
  shelters: Shelter[];
  onSubmit: (values: NeedFormValues) => Promise<void>;
  submitLabel?: string;
}

export function NeedForm({ initialValues, shelters, onSubmit, submitLabel = 'Zapisz' }: NeedFormProps) {
  return (
    <Formik
      initialValues={{ ...DEFAULTS, ...initialValues }}
      validationSchema={validationSchema}
      onSubmit={onSubmit}
      enableReinitialize
    >
      {({ isSubmitting, errors, touched }) => (
        <Form className={styles.form} noValidate>
          <div className={styles.field}>
            <label className={styles.label} htmlFor="title">Tytuł *</label>
            <Field id="title" name="title" type="text" className={styles.input} />
            {touched.title && errors.title && <p className={styles.fieldError}>{errors.title}</p>}
          </div>

          <div className={styles.field}>
            <label className={styles.label} htmlFor="description">Opis</label>
            <Field id="description" name="description" as="textarea" rows={3} className={styles.textarea} />
          </div>

          <div className={styles.row}>
            <div className={styles.field}>
              <label className={styles.label} htmlFor="status">Status *</label>
              <Field id="status" name="status" as="select" className={styles.select}>
                {STATUS_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>{opt.label}</option>
                ))}
              </Field>
              {touched.status && errors.status && <p className={styles.fieldError}>{errors.status}</p>}
            </div>

            <div className={styles.field}>
              <label className={styles.label} htmlFor="quantity">Ilość</label>
              <Field id="quantity" name="quantity" type="number" min={1} className={styles.input} />
              {touched.quantity && errors.quantity && <p className={styles.fieldError}>{errors.quantity as string}</p>}
            </div>
          </div>

          <div className={styles.field}>
            <label className={styles.label} htmlFor="shelterId">Schronisko *</label>
            <Field id="shelterId" name="shelterId" as="select" className={styles.select}>
              <option value="">-- Wybierz schronisko --</option>
              {shelters.map((s) => (
                <option key={s.id} value={s.id}>{s.name}</option>
              ))}
            </Field>
            {touched.shelterId && errors.shelterId && <p className={styles.fieldError}>{errors.shelterId}</p>}
          </div>

          <div className={styles.field}>
            <label className={styles.label} htmlFor="imageUrl">URL zdjęcia</label>
            <Field id="imageUrl" name="imageUrl" type="url" className={styles.input} placeholder="https://..." />
            {touched.imageUrl && errors.imageUrl && <p className={styles.fieldError}>{errors.imageUrl}</p>}
          </div>

          <div className={styles.field}>
            <label className={styles.label} htmlFor="purchaseLink">Link do zakupu</label>
            <Field id="purchaseLink" name="purchaseLink" type="url" className={styles.input} placeholder="https://..." />
            {touched.purchaseLink && errors.purchaseLink && <p className={styles.fieldError}>{errors.purchaseLink}</p>}
          </div>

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
