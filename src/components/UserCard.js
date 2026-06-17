'use client';

import styles from './UserCard.module.css';

export default function UserCard({ nombre, cc, email, role, onEdit, onDelete }) {
  const cardClass = role === 'admin' ? styles.admin : styles.user;

  return (
    <div className={`${styles.card} ${cardClass}`}>
      <div className={styles.info}>
        <h3 className={styles.nombre}>{nombre}</h3>
        <p className={styles.detail}>
          <span className={styles.label}>CC:</span> {cc}
        </p>
        <p className={styles.detail}>
          <span className={styles.label}>Email:</span> {email}
        </p>
        <p className={styles.detail}>
          <span className={styles.label}>Rol:</span>{' '}
          <span className={styles.roleBadge}>{role}</span>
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
          ✏️
        </button>
        <button
          type="button"
          className={styles.deleteBtn}
          onClick={onDelete}
          title="Eliminar usuario"
          aria-label="Eliminar usuario"
        >
          🗑️
        </button>
      </div>
    </div>
  );
}
