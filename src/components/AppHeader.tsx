import Link from 'next/link';
import { IconArrowLeft, IconLogout, IconUsers } from './icons';
import styles from './AppHeader.module.css';

interface AppHeaderProps {
  title: string;
  subtitle?: string;
  backHref?: string;
  backLabel?: string;
  onLogout: () => void;
}

export default function AppHeader({
  title,
  subtitle,
  backHref,
  backLabel = 'Volver',
  onLogout,
}: AppHeaderProps) {
  return (
    <header className={styles.header}>
      <div className={styles.brand}>
        <div className={styles.logo}>
          <IconUsers size={22} />
        </div>
        <div className={styles.titles}>
          {backHref && (
            <Link href={backHref} className={styles.backLink}>
              <IconArrowLeft size={16} />
              {backLabel}
            </Link>
          )}
          <h1>{title}</h1>
          {subtitle && <p>{subtitle}</p>}
        </div>
      </div>
      <button type="button" className={styles.logoutBtn} onClick={onLogout}>
        <IconLogout size={18} />
        <span>Cerrar sesión</span>
      </button>
    </header>
  );
}
