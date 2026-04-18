import { needsApi } from '@/lib/api/needs';
import { NeedsContent } from '@/app/needs/NeedsContent';
import type { NeedSortBy, SortOrder } from '@/types/api';

interface PageProps {
  searchParams: Promise<{ sortBy?: string; sortOrder?: string; page?: string }>;
}

export default async function HomePage({ searchParams }: PageProps) {
  const params = await searchParams;
  const sortBy = (params.sortBy as NeedSortBy) ?? 'createdAt';
  const sortOrder = (params.sortOrder as SortOrder) ?? 'DESC';
  const page = Math.max(1, parseInt(params.page ?? '1', 10));

  const data = await needsApi.getAll({ sortBy, sortOrder, page, limit: 12 });

  return (
    <NeedsContent
      data={data}
      sortBy={sortBy}
      sortOrder={sortOrder}
      page={page}
    />
  );
}
