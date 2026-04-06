import { useEffect, useCallback } from 'react';
import { observer } from 'mobx-react-lite';
import { useStore } from '@/app/StoreContext.tsx';
import { CounterRow } from '../counter-row/CounterRow.tsx';
import { Pagination } from '@/shared/ui/index.ts';
import styles from './CountersTable.module.css';

export const CountersTable = observer(() => {
  const store = useStore();

  useEffect(() => {
    store.loadMeters();
  }, [store, store.currentPage]);

  const handleDelete = useCallback(
    (id: string) => {
      store.removeMeter(id);
    },
    [store]
  );

  const handlePageChange = useCallback(
    (page: number) => {
      store.setPage(page);
    },
    [store]
  );

  return (
    <div className={styles.table}>
      <div className={styles.header}>
        <div className={styles.headerCellNumber}>
          <span className={styles.headerText}>№</span>
        </div>
        <div className={styles.headerCellType}>
          <span className={styles.headerText}>Тип</span>
        </div>
        <div className={styles.headerCellDate}>
          <span className={styles.headerText}>Дата установки</span>
        </div>
        <div className={styles.headerCellAuto}>
          <span className={styles.headerText}>Автоматический</span>
        </div>
        <div className={styles.headerCellReading}>
          <span className={styles.headerText}>Текущие показания</span>
        </div>
        <div className={styles.headerCellAddress}>
          <span className={styles.headerText}>Адрес</span>
        </div>
        <div className={styles.headerCellNote}>
          <span className={styles.headerText}>Примечание</span>
        </div>
        <div className={styles.headerCellAction} />
      </div>

      <div className={styles.body}>
        {store.isLoading && store.meters.length === 0 ? (
          <div className={styles.loading}>Загрузка...</div>
        ) : (
          store.meters.map((meter, i) => (
            <CounterRow
              key={meter.id}
              index={store.offset + i + 1}
              meter={meter}
              address={store.getAddress(meter.areaId)}
              isDeleting={store.isDeleting(meter.id)}
              onDelete={handleDelete}
            />
          ))
        )}
      </div>

      <Pagination
        currentPage={store.currentPage}
        totalPages={store.totalPages}
        onPageChange={handlePageChange}
      />
    </div>
  );
});
