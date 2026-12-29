export interface AlmanacData {
  date: string;
  lunarDateText: string;
  lunarYearText: string;
  solarTerm: string | null;
  yi?: string[];
  ji?: string[];
  ganZhi?: { year: string; month: string; day: string };
  source?: string;
}

interface Envelope<T> {
  code?: number | string;
  message?: string;
  data?: T;
}

export async function fetchAlmanac(): Promise<AlmanacData> {
  const response = await fetch('/api/almanac', {
    method: 'GET',
    credentials: 'omit',
    headers: { Accept: 'application/json' },
  });
  if (!response.ok) {
    throw new Error(`almanac request failed (${response.status})`);
  }
  const payload = (await response.json()) as Envelope<AlmanacData> | null;
  if (!payload || payload.code !== 0 || !payload.data) {
    throw new Error(payload?.message || 'almanac request failed');
  }
  return payload.data;
}
