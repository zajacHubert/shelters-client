import type {
  CreateNeedData,
  Need,
  NeedsQueryParams,
  PaginatedResult,
  UpdateNeedData,
} from '@/types/api';
import { API_URL, buildUrl, parseResponse } from './client';

export const needsApi = {
  getAll(params: NeedsQueryParams = {}): Promise<PaginatedResult<Need>> {
    return fetch(
      buildUrl(
        `${API_URL}/needs`,
        params as Record<string, string | number | undefined>,
      ),
      { cache: 'no-store' },
    ).then((res) => parseResponse<PaginatedResult<Need>>(res));
  },

  getOne(id: string): Promise<Need> {
    return fetch(`${API_URL}/needs/${id}`, { cache: 'no-store' }).then((res) =>
      parseResponse<Need>(res),
    );
  },

  create(data: CreateNeedData): Promise<Need> {
    return fetch(`${API_URL}/needs`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    }).then((res) => parseResponse<Need>(res));
  },

  update(id: string, data: UpdateNeedData): Promise<Need> {
    return fetch(`${API_URL}/needs/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    }).then((res) => parseResponse<Need>(res));
  },

  remove(id: string): Promise<void> {
    return fetch(`${API_URL}/needs/${id}`, { method: 'DELETE' }).then((res) =>
      parseResponse<void>(res),
    );
  },
};
