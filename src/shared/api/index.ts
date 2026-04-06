const BASE = '/api/v4/test';

export interface PaginatedResponse<T> {
  count: number;
  next: string | null;
  previous: string | null;
  results: T[];
}

export interface MeterDTO {
  id: string;
  _type: string[];
  area: { id: string };
  is_automatic: boolean | null;
  communication: string;
  description: string;
  serial_number: string;
  installation_date: string;
  brand_name: string | null;
  model_name: string | null;
  initial_values: number[];
}

export interface AreaDTO {
  id: string;
  number: number;
  str_number: string;
  str_number_full: string;
  house: {
    address: string;
    id: string;
  };
}

export async function fetchMeters(
  limit: number,
  offset: number
): Promise<PaginatedResponse<MeterDTO>> {
  const res = await fetch(`${BASE}/meters/?limit=${limit}&offset=${offset}`);
  if (!res.ok) throw new Error(`Meters: ${res.status}`);
  return res.json();
}

export async function fetchAreas(
  ids: string[]
): Promise<PaginatedResponse<AreaDTO>> {
  const params = new URLSearchParams();
  ids.forEach((id) => params.append('id__in', id));
  const res = await fetch(`${BASE}/areas/?${params}`);
  if (!res.ok) throw new Error(`Areas: ${res.status}`);
  return res.json();
}

export async function deleteMeter(meterId: string): Promise<void> {
  const res = await fetch(`${BASE}/meters/${meterId}/`, { method: 'DELETE' });
  if (!res.ok) throw new Error(`Delete: ${res.status}`);
}
