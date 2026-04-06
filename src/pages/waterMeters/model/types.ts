export type MeterApiType = 'ColdWaterAreaMeter' | 'HotWaterAreaMeter';

export const METER_TYPE_LABELS: Record<MeterApiType, string> = {
  ColdWaterAreaMeter: 'ХВС',
  HotWaterAreaMeter: 'ГВС',
};
