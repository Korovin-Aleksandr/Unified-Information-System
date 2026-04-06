import { CountersTable } from '../counters-table/CountersTable.tsx';
import styles from './WaterMetersPage.module.css';

export function WaterMetersPage() {
  return (
    <div className={styles.page}>
      <h1 className={styles.title}>Список счётчиков</h1>
      <CountersTable />
    </div>
  );
}
