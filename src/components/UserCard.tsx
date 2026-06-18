'use client';

import styles from './UserCard.module.css';
import { IconEdit, IconTrash } from './icons';
import type { UserRole } from '@/types/user';

interface UserCardProps {
  nombre: string;
  cc: string;
  email: string;
  role: UserRole;
  onEdit: () => void;
  onDelete: () => void;
}

function getInitials(name: string): string {
  return name
    .split(' ')
    .map((part) => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();
}

export default function UserCard({
  nombre,
  cc,
  email,
  role,
  onEdit,
  onDelete,
}: UserCardProps) {
  const cardClass = role === 'admin' ? styles.admin : styles.user;

  return (
    <article className={`${styles.card} ${cardClass}`}>
      <div className={styles.top}>
        <div className={styles.profile}>
          <div className={styles.avatar}>{getInitials(nombre)}</div>
          <h3 className={styles.nombre}>{nombre}</h3>
        </div>
        <span className={styles.roleBadge}>{role}</span>
      </div>

      <div className={styles.details}>
        <p className={styles.detail}>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden>
            <rect x="3" y="4" width="18" height="16" rx="2" stroke="currentColor" strokeWidth="2" />
            <path d="M7 8h10M7 12h6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          </svg>
          {cc}
        </p>
        <p className={styles.detail}>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden>
            <path d="M4 6h16v12H4z" stroke="currentColor" strokeWidth="2" />
            <path d="M4 7l8 6 8-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          </svg>
          {email}
        </p>
      </div>

      <div className={styles.actions}>
        <button
          type="button"
          className={styles.editBtn}
          onClick={onEdit}
          title="Editar usuario"
          aria-label="Editar usuario"
        >
          <IconEdit size={16} />
          Editar
        </button>
        <button
          type="button"
          className={styles.deleteBtn}
          onClick={onDelete}
          title="Eliminar usuario"
          aria-label="Eliminar usuario"
        >
          <IconTrash size={16} />
          Eliminar
        </button>
      </div>
    </article>
  );
}
