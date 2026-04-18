'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import styles from './Navbar.module.css';

export function Navbar() {
  const pathname = usePathname();

  const isActive = (href: string) =>
    href === '/' ? pathname === '/' : pathname.startsWith(href);

  return (
    <nav className={styles.nav}>
      <div className={styles.brand}>
        <Link href='/'>🐾 Shelters</Link>
      </div>
      <ul className={styles.links}>
        <li>
          <Link href='/' className={isActive('/') ? styles.active : ''}>
            Potrzeby
          </Link>
        </li>
        <li>
          <Link
            href='/shelters'
            className={isActive('/shelters') ? styles.active : ''}
          >
            Schroniska
          </Link>
        </li>
        <li>
          <Link href='/needs/new' className={styles.btnOutline}>
            + Potrzeba
          </Link>
        </li>
        <li>
          <Link href='/shelters/new' className={styles.btnOutline}>
            + Schronisko
          </Link>
        </li>
      </ul>
    </nav>
  );
}
