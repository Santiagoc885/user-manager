'use client';

import { useState, type FormEvent } from 'react';
import { useRouter } from 'next/navigation';
import { login } from '@/services/authService';
import { IconShield, IconUsers } from '@/components/icons';
import styles from './login.module.css';

export default function LoginPageClient() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const data = await login(email, password);

      localStorage.setItem('user', JSON.stringify(data.user));
      localStorage.setItem('token', data.token);

      router.push('/dashboard');
    } catch (err) {
      const message =
        err instanceof Error ? err.message : 'Email o contraseña incorrectos.';
      setError(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={styles.container}>
      <aside className={styles.brandPanel}>
        <div className={styles.brandContent}>
          <div className={styles.logoBadge}>
            <IconUsers size={28} />
          </div>
          <h1 className={styles.brandTitle}>User Manager</h1>
          <p className={styles.brandText}>
            Plataforma de gestión de usuarios con autenticación segura,
            roles y panel de administración.
          </p>
          <div className={styles.features}>
            <div className={styles.feature}>
              <span className={styles.featureDot} />
              Autenticación con roles admin y user
            </div>
            <div className={styles.feature}>
              <span className={styles.featureDot} />
              CRUD completo de usuarios
            </div>
            <div className={styles.feature}>
              <span className={styles.featureDot} />
              Datos persistentes en MongoDB
            </div>
          </div>
        </div>
      </aside>

      <div className={styles.formPanel}>
        <div className={styles.card}>
          <div className={styles.mobileLogo}>
            <div className={styles.logoBadge}>
              <IconShield size={22} />
            </div>
            <span>User Manager</span>
          </div>

          <h2 className={styles.title}>Bienvenido</h2>
          <p className={styles.subtitle}>Inicia sesión para continuar</p>

          {error && <p className={styles.error}>{error}</p>}

          <form onSubmit={handleSubmit} className={styles.form}>
            <div className={styles.field}>
              <label htmlFor="email">Email</label>
              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="tu@email.com"
                required
              />
            </div>

            <div className={styles.field}>
              <label htmlFor="password">Contraseña</label>
              <input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                required
              />
            </div>

            <button type="submit" className={styles.submitBtn} disabled={loading}>
              {loading ? 'Iniciando sesión...' : 'Iniciar sesión'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
