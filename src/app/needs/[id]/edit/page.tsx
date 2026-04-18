import Link from 'next/link';
import { needsApi } from '@/lib/api/needs';
import { sheltersApi } from '@/lib/api/shelters';
import { EditNeedForm } from './EditNeedForm';
import styles from '../../new/page.module.css';

export default async function EditNeedPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const [need, sheltersData] = await Promise.all([
    needsApi.getOne(id),
    sheltersApi.getAll({ limit: 100 }),
  ]);

  return (
    <div className={styles.container}>
      <Link href="/" className={styles.back}>← Potrzeby</Link>
      <h1 className={styles.title}>Edytuj potrzebę</h1>
      <EditNeedForm need={need} shelters={sheltersData.data} />
    </div>
  );
}
