import {
  CountersStore,
  type ICountersStore,
} from '@/pages/waterMeters/model/store.ts';

const store = CountersStore.create();

export function useStore(): ICountersStore {
  return store;
}
