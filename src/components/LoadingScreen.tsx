import styles from './LoadingScreen.module.css';

interface LoadingScreenProps {
  message?: string;
}

export default function LoadingScreen({ message = 'Cargando...' }: LoadingScreenProps) {
  return (
    <div className={styles.screen}>
      <div className={styles.spinner} />
      <p>{message}</p>
    </div>
  );
}
