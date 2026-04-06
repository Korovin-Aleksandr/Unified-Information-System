import { types, flow, cast } from 'mobx-state-tree';
import type { Instance } from 'mobx-state-tree';
import {
  fetchMeters,
  fetchAreas,
  deleteMeter,
  type MeterDTO,
} from '@/shared/api/index.ts';

const PAGE_SIZE = 20;

const Meter = types.model('Meter', {
  id: types.identifier,
  _type: types.array(types.string),
  areaId: types.string,
  is_automatic: types.maybeNull(types.boolean),
  description: types.string,
  installation_date: types.string,
  initial_values: types.array(types.number),
});

const Area = types.model('Area', {
  id: types.identifier,
  str_number_full: types.string,
  house_address: types.string,
});

export const CountersStore = types
  .model('CountersStore', {
    meters: types.array(Meter),
    areas: types.map(Area),
    totalCount: 0,
    currentPage: 1,
    isLoading: false,
    deletingIds: types.map(types.boolean),
  })
  .views((self) => ({
    get offset() {
      return (self.currentPage - 1) * PAGE_SIZE;
    },
    get totalPages() {
      return Math.max(1, Math.ceil(self.totalCount / PAGE_SIZE));
    },
    getAddress(areaId: string): string {
      const area = self.areas.get(areaId);
      if (!area) return '—';
      return `${area.house_address}, ${area.str_number_full}`;
    },
    isDeleting(meterId: string): boolean {
      return self.deletingIds.has(meterId);
    },
  }))
  .actions((self) => {
    const loadAreas = flow(function* loadAreas(ids: string[]) {
      const unknownIds = ids.filter((id) => !self.areas.has(id));
      if (unknownIds.length === 0) return;

      const data = yield fetchAreas(unknownIds);
      for (const area of data.results) {
        self.areas.put({
          id: area.id,
          str_number_full: area.str_number_full,
          house_address: area.house?.address ?? '',
        });
      }
    });

    const loadMeters = flow(function* loadMeters() {
      self.isLoading = true;
      try {
        const data = yield fetchMeters(PAGE_SIZE, self.offset);
        self.totalCount = data.count;

        const mapped = (data.results as MeterDTO[]).map((m) => ({
          id: m.id,
          _type: m._type,
          areaId: m.area?.id ?? '',
          is_automatic: m.is_automatic,
          description: m.description ?? '',
          installation_date: m.installation_date,
          initial_values: m.initial_values,
        }));
        self.meters = cast(mapped);

        const areaIds = [
          ...new Set(mapped.map((m) => m.areaId).filter(Boolean)),
        ];
        if (areaIds.length > 0) {
          yield loadAreas(areaIds);
        }
      } finally {
        self.isLoading = false;
      }
    });

    const removeMeter = flow(function* removeMeter(meterId: string) {
      self.deletingIds.set(meterId, true);
      try {
        yield deleteMeter(meterId);
        yield loadMeters();
      } finally {
        self.deletingIds.delete(meterId);
      }
    });

    return {
      loadMeters,
      loadAreas,
      removeMeter,
      setPage(page: number) {
        self.currentPage = page;
      },
    };
  });

export interface ICountersStore extends Instance<typeof CountersStore> {}
export interface IMeter extends Instance<typeof Meter> {}
