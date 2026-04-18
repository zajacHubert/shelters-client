import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { needsApi } from '@/lib/api/needs';
import type { CreateNeedData, Need, NeedsQueryParams, PaginatedResult, UpdateNeedData } from '@/types/api';

export const needsKeys = {
  all: ['needs'] as const,
  lists: () => [...needsKeys.all, 'list'] as const,
  list: (params: NeedsQueryParams) => [...needsKeys.lists(), params] as const,
};

export function useNeeds(params: NeedsQueryParams = {}, initialData?: PaginatedResult<Need>) {
  return useQuery({
    queryKey: needsKeys.list(params),
    queryFn: () => needsApi.getAll(params),
    initialData,
  });
}

export function useCreateNeed() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: CreateNeedData) => needsApi.create(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: needsKeys.lists() });
    },
  });
}

export function useUpdateNeed(id: string) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: UpdateNeedData) => needsApi.update(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: needsKeys.lists() });
    },
  });
}

export function useDeleteNeed() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => needsApi.remove(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: needsKeys.lists() });
    },
  });
}
