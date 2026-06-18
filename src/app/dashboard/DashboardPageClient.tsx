'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import AppHeader from '@/components/AppHeader';
import LoadingScreen from '@/components/LoadingScreen';
import { IconUsers } from '@/components/icons';
import styles from './dashboard.module.css';
import type { SessionUser } from '@/types/user';

function getInitials(name: string): string {
  return name
    .split(' ')
    .map((part) => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();
}

export default function DashboardPageClient() {
  const router = useRouter();
  const [user, setUser] = useState<SessionUser | null>(null);

  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    if (!storedUser) {
      router.push('/login');
      return;
    }
    setUser(JSON.parse(storedUser) as SessionUser);
  }, [router]);

  const handleLogout = () => {
    localStorage.removeItem('user');
    localStorage.removeItem('token');
    router.push('/login');
  };

  if (!user) {
    return <LoadingScreen />;
  }

  return (
    <div className={styles.container}>
      <AppHeader title="Dashboard" subtitle="Panel de usuario" onLogout={handleLogout} />

      <main className={styles.main}>
        <div className={styles.hero}>
          <p className={styles.greeting}>Hola de nuevo</p>
          <h2>{user.nombre}</h2>
        </div>

        <div className={styles.welcomeCard}>
          <div className={styles.profileHeader}>
            <div className={styles.avatar}>{getInitials(user.nombre)}</div>
            <div className={styles.profileMeta}>
              <h3>{user.nombre}</h3>
              <p>{user.email}</p>
            </div>
          </div>

          <div className={styles.userInfo}>
            <div className={styles.infoItem}>
              <span className={styles.infoLabel}>Nombre</span>
              <span className={styles.infoValue}>{user.nombre}</span>
            </div>
            <div className={styles.infoItem}>
              <span className={styles.infoLabel}>Email</span>
              <span className={styles.infoValue}>{user.email}</span>
            </div>
            <div className={styles.infoItem}>
              <span className={styles.infoLabel}>Rol</span>
              <span
                className={`${styles.roleBadge} ${
                  user.role === 'admin' ? styles.roleBadgeAdmin : ''
                }`}
              >
                {user.role}
              </span>
            </div>
          </div>
        </div>

        {user.role === 'admin' && (
          <div className={styles.adminLink}>
            <Link href="/admin/users" className={styles.linkBtn}>
              <IconUsers size={18} />
              Administrar usuarios
            </Link>
          </div>
        )}
      </main>
    </div>
  );
}
