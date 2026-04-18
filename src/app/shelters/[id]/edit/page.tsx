import Link from 'next/link';
import { sheltersApi } from '@/lib/api/shelters';
import { EditShelterForm } from './EditShelterForm';
import styles from '../../new/page.module.css';

export default async function EditShelterPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const shelter = await sheltersApi.getOne(id);

  return (
    <div className={styles.container}>
      <Link href={`/shelters/${id}`} className={styles.back}>← {shelter.name}</Link>
      <h1 className={styles.title}>Edytuj schronisko</h1>
      <EditShelterForm shelter={shelter} />
    </div>
  );
}
