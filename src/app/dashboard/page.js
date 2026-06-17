'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import styles from './dashboard.module.css';

export default function DashboardPage() {
  const router = useRouter();
  const [user, setUser] = useState(null);

  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    if (!storedUser) {
      router.push('/login');
      return;
    }
    setUser(JSON.parse(storedUser));
  }, [router]);

  const handleLogout = () => {
    localStorage.removeItem('user');
    localStorage.removeItem('token');
    router.push('/login');
  };

  if (!user) {
    return (
      <div className={styles.loading}>
        <p>Cargando...</p>
      </div>
    );
  }

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <h1>Dashboard</h1>
        <button type="button" className={styles.logoutBtn} onClick={handleLogout}>
          Cerrar sesión
        </button>
      </header>

      <main className={styles.main}>
        <div className={styles.welcomeCard}>
          <h2>¡Bienvenido, {user.nombre}!</h2>
          <div className={styles.userInfo}>
            <div className={styles.infoRow}>
              <span className={styles.label}>Nombre:</span>
              <span>{user.nombre}</span>
            </div>
            <div className={styles.infoRow}>
              <span className={styles.label}>Email:</span>
              <span>{user.email}</span>
            </div>
            <div className={styles.infoRow}>
              <span className={styles.label}>Rol:</span>
              <span className={styles.roleBadge}>{user.role}</span>
            </div>
          </div>
        </div>

        {user.role === 'admin' && (
          <div className={styles.adminLink}>
            <Link href="/admin/users" className={styles.linkBtn}>
              Administrar usuarios →
            </Link>
          </div>
        )}
      </main>
    </div>
  );
}
