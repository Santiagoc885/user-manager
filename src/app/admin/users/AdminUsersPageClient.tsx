'use client';

import { useEffect, useState, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import UserCard from '@/components/UserCard';
import UserForm from '@/components/UserForm';
import AppHeader from '@/components/AppHeader';
import LoadingScreen from '@/components/LoadingScreen';
import { IconPlus, IconUsers } from '@/components/icons';
import { getUsers, createUser, updateUser, deleteUser } from '@/services/userService';
import styles from './users.module.css';
import type { SessionUser, UserFormData, UserResponse } from '@/types/user';

export default function AdminUsersPageClient() {
  const router = useRouter();
  const [currentUser, setCurrentUser] = useState<SessionUser | null>(null);
  const [users, setUsers] = useState<UserResponse[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [editingUser, setEditingUser] = useState<UserResponse | null>(null);

  const fetchUsers = useCallback(async () => {
    try {
      const data = await getUsers();
      setUsers(data);
      setError('');
    } catch (err) {
      const message =
        err instanceof Error ? err.message : 'Error al cargar usuarios';
      setError(message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    if (!storedUser) {
      router.push('/login');
      return;
    }

    const parsed = JSON.parse(storedUser) as SessionUser;
    if (parsed.role !== 'admin') {
      router.push('/dashboard');
      return;
    }

    setCurrentUser(parsed);
    fetchUsers();
  }, [router, fetchUsers]);

  const handleLogout = () => {
    localStorage.removeItem('user');
    localStorage.removeItem('token');
    router.push('/login');
  };

  const handleCreate = () => {
    setEditingUser(null);
    setShowForm(true);
  };

  const handleEdit = (user: UserResponse) => {
    setEditingUser(user);
    setShowForm(true);
  };

  const handleDelete = async (user: UserResponse) => {
    const confirmed = window.confirm(
      `¿Estás seguro de eliminar a ${user.nombre}?`
    );
    if (!confirmed) return;

    try {
      await deleteUser(user._id);
      await fetchUsers();
    } catch (err) {
      const message =
        err instanceof Error ? err.message : 'Error al eliminar usuario';
      alert(message);
    }
  };

  const handleFormSubmit = async (formData: UserFormData) => {
    try {
      if (editingUser) {
        await updateUser(editingUser._id, formData);
      } else {
        await createUser(formData);
      }
      setShowForm(false);
      setEditingUser(null);
      setError('');
      await fetchUsers();
    } catch (err) {
      const message =
        err instanceof Error ? err.message : 'Error al guardar usuario';
      setError(message);
      throw err;
    }
  };

  const handleFormCancel = () => {
    setShowForm(false);
    setEditingUser(null);
  };

  if (!currentUser) {
    return <LoadingScreen />;
  }

  return (
    <div className={styles.container}>
      <AppHeader
        title="Usuarios"
        subtitle="Administración del sistema"
        backHref="/dashboard"
        backLabel="Dashboard"
        onLogout={handleLogout}
      />

      <main className={styles.main}>
        <div className={styles.toolbar}>
          <div className={styles.stats}>
            <div className={styles.statCard}>
              <IconUsers size={22} />
              <div>
                <div className={styles.statValue}>{users.length}</div>
                <div className={styles.statLabel}>
                  usuario{users.length !== 1 ? 's' : ''} registrado
                  {users.length !== 1 ? 's' : ''}
                </div>
              </div>
            </div>
          </div>
          <button type="button" className={styles.createBtn} onClick={handleCreate}>
            <IconPlus size={18} />
            Crear usuario
          </button>
        </div>

        {error && <p className={styles.error}>{error}</p>}

        {loading ? (
          <div className={styles.skeletonGrid}>
            {[1, 2, 3].map((i) => (
              <div key={i} className={styles.skeleton} />
            ))}
          </div>
        ) : users.length === 0 ? (
          <div className={styles.empty}>
            <div className={styles.emptyIcon}>
              <IconUsers size={28} />
            </div>
            <p>No hay usuarios registrados. ¡Crea el primero!</p>
            <button type="button" className={styles.createBtn} onClick={handleCreate}>
              <IconPlus size={18} />
              Crear usuario
            </button>
          </div>
        ) : (
          <div className={styles.grid}>
            {users.map((user) => (
              <UserCard
                key={user._id}
                nombre={user.nombre}
                cc={user.cc}
                email={user.email}
                role={user.role}
                onEdit={() => handleEdit(user)}
                onDelete={() => handleDelete(user)}
              />
            ))}
          </div>
        )}
      </main>

      {showForm && (
        <UserForm
          user={editingUser}
          onSubmit={handleFormSubmit}
          onCancel={handleFormCancel}
        />
      )}
    </div>
  );
}
