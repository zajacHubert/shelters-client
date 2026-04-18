import { sheltersApi } from '@/lib/api/shelters';
import { SheltersContent } from '@/app/shelters/SheltersContent';

interface PageProps {
  searchParams: Promise<{ page?: string }>;
}

export default async function SheltersPage({ searchParams }: PageProps) {
  const params = await searchParams;
  const page = Math.max(1, parseInt(params.page ?? '1', 10));

  const data = await sheltersApi.getAll({ page, limit: 12 });

  return <SheltersContent data={data} page={page} />;
}
