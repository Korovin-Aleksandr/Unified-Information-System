import { observer } from 'mobx-react-lite';
import type { IMeter } from '../../model/store.ts';
import type { MeterApiType } from '../../model/types.ts';
import { CounterTypeCell } from '../counter-type-cell/CounterTypeCell.tsx';
import { TrashIcon } from '@/shared/ui/index.ts';
import { formatDate } from '@/shared/lib/index.ts';
import styles from './CounterRow.module.css';

interface CounterRowProps {
  index: number;
  meter: IMeter;
  address: string;
  isDeleting: boolean;
  onDelete: (id: string) => void;
}

function getMeterType(types: string[]): MeterApiType | null {
  const known: MeterApiType[] = ['ColdWaterAreaMeter', 'HotWaterAreaMeter'];
  return (
    (types.find((t) => known.includes(t as MeterApiType)) as MeterApiType) ??
    null
  );
}

export const CounterRow = observer(function CounterRow({
  index,
  meter,
  address,
  isDeleting,
  onDelete,
}: CounterRowProps) {
  const meterType = getMeterType([...meter._type]);

  return (
    <div className={styles.row}>
      <div className={styles.cellNumber}>
        <span className={styles.numberText}>{index}</span>
      </div>
      <div className={styles.cellType}>
        {meterType && <CounterTypeCell type={meterType} />}
      </div>
      <div className={styles.cellDate}>
        <span className={styles.bodyText}>
          {formatDate(meter.installation_date)}
        </span>
      </div>
      <div className={styles.cellAuto}>
        <span className={styles.bodyText}>
          {meter.is_automatic == null ? '—' : meter.is_automatic ? 'да' : 'нет'}
        </span>
      </div>
      <div className={styles.cellReading}>
        <span className={styles.bodyText}>
          {meter.initial_values.join(', ')}
        </span>
      </div>
      <div className={styles.cellAddress}>
        <span className={styles.bodyText}>{address}</span>
      </div>
      <div className={styles.cellNote}>
        <span className={styles.noteText}>{meter.description}</span>
      </div>
      <div className={styles.cellAction}>
        {isDeleting ? (
          <span className={styles.spinner} />
        ) : (
          <button
            className={styles.deleteButton}
            onClick={() => onDelete(meter.id)}
            aria-label="Удалить"
          >
            <TrashIcon />
          </button>
        )}
      </div>
    </div>
  );
});
