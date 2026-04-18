import type {
  CreateShelterData,
  PaginatedResult,
  Shelter,
  SheltersQueryParams,
  UpdateShelterData,
} from '@/types/api';
import { API_URL, buildUrl, parseResponse } from './client';

export const sheltersApi = {
  getAll(params: SheltersQueryParams = {}): Promise<PaginatedResult<Shelter>> {
    return fetch(
      buildUrl(
        `${API_URL}/shelters`,
        params as Record<string, string | number | undefined>,
      ),
      { cache: 'no-store' },
    ).then((res) => parseResponse<PaginatedResult<Shelter>>(res));
  },

  getOne(id: string): Promise<Shelter> {
    return fetch(`${API_URL}/shelters/${id}`, { cache: 'no-store' }).then(
      (res) => parseResponse<Shelter>(res),
    );
  },

  create(data: CreateShelterData): Promise<Shelter> {
    return fetch(`${API_URL}/shelters`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    }).then((res) => parseResponse<Shelter>(res));
  },

  update(id: string, data: UpdateShelterData): Promise<Shelter> {
    return fetch(`${API_URL}/shelters/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    }).then((res) => parseResponse<Shelter>(res));
  },

  remove(id: string): Promise<void> {
    return fetch(`${API_URL}/shelters/${id}`, { method: 'DELETE' }).then(
      (res) => parseResponse<void>(res),
    );
  },
};
