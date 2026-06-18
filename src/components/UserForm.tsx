'use client';

import { useState, type ChangeEvent, type FormEvent } from 'react';
import styles from './UserForm.module.css';
import type { UserFormData, UserResponse } from '@/types/user';

const initialForm: UserFormData = {
  nombre: '',
  cc: '',
  email: '',
  password: '',
  role: 'user',
};

interface UserFormProps {
  user?: UserResponse | null;
  onSubmit: (formData: UserFormData) => Promise<void>;
  onCancel: () => void;
}

export default function UserForm({ user, onSubmit, onCancel }: UserFormProps) {
  const [formData, setFormData] = useState<UserFormData>(
    user
      ? {
          nombre: user.nombre,
          cc: user.cc,
          email: user.email,
          password: '',
          role: user.role,
        }
      : initialForm
  );
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const isEditing = Boolean(user);

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      if (!isEditing && !formData.password) {
        setError('La contraseña es obligatoria para nuevos usuarios');
        setLoading(false);
        return;
      }

      await onSubmit(formData);
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Error al guardar';
      setError(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={styles.overlay}>
      <div className={styles.modal}>
        <h2 className={styles.title}>
          {isEditing ? 'Editar usuario' : 'Crear usuario'}
        </h2>
        <p className={styles.subtitle}>
          {isEditing
            ? 'Modifica los datos del usuario seleccionado'
            : 'Completa el formulario para registrar un nuevo usuario'}
        </p>

        {error && <p className={styles.error}>{error}</p>}

        <form onSubmit={handleSubmit} className={styles.form}>
          <div className={styles.field}>
            <label htmlFor="nombre">Nombre</label>
            <input
              id="nombre"
              name="nombre"
              type="text"
              value={formData.nombre}
              onChange={handleChange}
              required
            />
          </div>

          <div className={styles.field}>
            <label htmlFor="cc">Cédula</label>
            <input
              id="cc"
              name="cc"
              type="text"
              value={formData.cc}
              onChange={handleChange}
              required
            />
          </div>

          <div className={styles.field}>
            <label htmlFor="email">Email</label>
            <input
              id="email"
              name="email"
              type="email"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className={styles.field}>
            <label htmlFor="password">
              Contraseña {isEditing && '(dejar vacío para no cambiar)'}
            </label>
            <input
              id="password"
              name="password"
              type="password"
              value={formData.password}
              onChange={handleChange}
              required={!isEditing}
            />
          </div>

          <div className={styles.field}>
            <label htmlFor="role">Rol</label>
            <select
              id="role"
              name="role"
              value={formData.role}
              onChange={handleChange}
              required
            >
              <option value="user">user</option>
              <option value="admin">admin</option>
            </select>
          </div>

          <div className={styles.actions}>
            <button type="button" className={styles.cancelBtn} onClick={onCancel}>
              Cancelar
            </button>
            <button type="submit" className={styles.submitBtn} disabled={loading}>
              {loading ? 'Guardando...' : 'Guardar'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
