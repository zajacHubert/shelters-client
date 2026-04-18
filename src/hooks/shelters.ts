import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { sheltersApi } from '@/lib/api/shelters';
import type { CreateShelterData, PaginatedResult, Shelter, SheltersQueryParams, UpdateShelterData } from '@/types/api';

export const sheltersKeys = {
  all: ['shelters'] as const,
  lists: () => [...sheltersKeys.all, 'list'] as const,
  list: (params: SheltersQueryParams) => [...sheltersKeys.lists(), params] as const,
};

export function useShelters(params: SheltersQueryParams = {}, initialData?: PaginatedResult<Shelter>) {
  return useQuery({
    queryKey: sheltersKeys.list(params),
    queryFn: () => sheltersApi.getAll(params),
    initialData,
  });
}

export function useCreateShelter() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: CreateShelterData) => sheltersApi.create(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: sheltersKeys.lists() });
    },
  });
}

export function useUpdateShelter(id: string) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: UpdateShelterData) => sheltersApi.update(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: sheltersKeys.lists() });
    },
  });
}

export function useDeleteShelter() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => sheltersApi.remove(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: sheltersKeys.lists() });
    },
  });
}
