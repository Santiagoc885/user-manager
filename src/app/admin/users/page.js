'use client';

import { useEffect, useState, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import UserCard from '@/components/UserCard';
import UserForm from '@/components/UserForm';
import { getUsers, createUser, updateUser, deleteUser } from '@/services/userService';
import styles from './users.module.css';

export default function AdminUsersPage() {
  const router = useRouter();
  const [currentUser, setCurrentUser] = useState(null);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [editingUser, setEditingUser] = useState(null);

  const fetchUsers = useCallback(async () => {
    try {
      const data = await getUsers();
      setUsers(data);
      setError('');
    } catch (err) {
      setError(err.message);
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

    const parsed = JSON.parse(storedUser);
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

  const handleEdit = (user) => {
    setEditingUser(user);
    setShowForm(true);
  };

  const handleDelete = async (user) => {
    const confirmed = window.confirm(
      `¿Estás seguro de eliminar a ${user.nombre}?`
    );
    if (!confirmed) return;

    try {
      await deleteUser(user._id);
      await fetchUsers();
    } catch (err) {
      alert(err.message);
    }
  };

  const handleFormSubmit = async (formData) => {
    if (editingUser) {
      await updateUser(editingUser._id, formData);
    } else {
      await createUser(formData);
    }
    setShowForm(false);
    setEditingUser(null);
    await fetchUsers();
  };

  const handleFormCancel = () => {
    setShowForm(false);
    setEditingUser(null);
  };

  if (!currentUser) {
    return (
      <div className={styles.loading}>
        <p>Cargando...</p>
      </div>
    );
  }

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <div className={styles.headerLeft}>
          <Link href="/dashboard" className={styles.backLink}>
            ← Dashboard
          </Link>
          <h1>Administración de usuarios</h1>
        </div>
        <button type="button" className={styles.logoutBtn} onClick={handleLogout}>
          Cerrar sesión
        </button>
      </header>

      <main className={styles.main}>
        <div className={styles.toolbar}>
          <p className={styles.count}>
            {users.length} usuario{users.length !== 1 ? 's' : ''} registrado
            {users.length !== 1 ? 's' : ''}
          </p>
          <button type="button" className={styles.createBtn} onClick={handleCreate}>
            + Crear usuario
          </button>
        </div>

        {error && <p className={styles.error}>{error}</p>}

        {loading ? (
          <p className={styles.loadingText}>Cargando usuarios...</p>
        ) : users.length === 0 ? (
          <div className={styles.empty}>
            <p>No hay usuarios registrados. ¡Crea el primero!</p>
            <button type="button" className={styles.createBtn} onClick={handleCreate}>
              + Crear usuario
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
