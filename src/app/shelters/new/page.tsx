import Link from 'next/link';
import { NewShelterForm } from './NewShelterForm';
import styles from './page.module.css';

export default function NewShelterPage() {
  return (
    <div className={styles.container}>
      <Link href="/shelters" className={styles.back}>← Schroniska</Link>
      <h1 className={styles.title}>Nowe schronisko</h1>
      <NewShelterForm />
    </div>
  );
}
