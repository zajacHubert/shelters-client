import Link from 'next/link';
import { sheltersApi } from '@/lib/api/shelters';
import { NewNeedForm } from './NewNeedForm';
import styles from './page.module.css';

export default async function NewNeedPage({
  searchParams,
}: {
  searchParams: Promise<{ shelterId?: string }>;
}) {
  const { shelterId } = await searchParams;
  const sheltersData = await sheltersApi.getAll({ limit: 100 });

  return (
    <div className={styles.container}>
      <Link href="/" className={styles.back}>← Potrzeby</Link>
      <h1 className={styles.title}>Nowa potrzeba</h1>
      <NewNeedForm shelters={sheltersData.data} preselectedShelterId={shelterId} />
    </div>
  );
}
