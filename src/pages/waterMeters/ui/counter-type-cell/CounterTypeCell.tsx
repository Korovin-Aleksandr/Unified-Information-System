import type { FC } from 'react';
import type { MeterApiType } from '../../model/types.ts';
import { METER_TYPE_LABELS } from '../../model/types.ts';
import { ColdWaterIcon, HotWaterIcon } from '@/shared/ui/index.ts';
import styles from './CounterTypeCell.module.css';

const ICON_MAP: Record<MeterApiType, FC> = {
  ColdWaterAreaMeter: ColdWaterIcon,
  HotWaterAreaMeter: HotWaterIcon,
};

interface CounterTypeCellProps {
  type: MeterApiType;
}

export function CounterTypeCell({ type }: CounterTypeCellProps) {
  const Icon = ICON_MAP[type];
  const label = METER_TYPE_LABELS[type];

  return (
    <div className={styles.cell}>
      {Icon && <Icon />}
      <span className={styles.label}>{label ?? type}</span>
    </div>
  );
}
