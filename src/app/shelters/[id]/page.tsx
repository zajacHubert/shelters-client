import { needsApi } from '@/lib/api/needs';
import { sheltersApi } from '@/lib/api/shelters';
import { ShelterDetailClient } from './ShelterDetailClient';

export default async function ShelterDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const [shelter, needsData] = await Promise.all([
    sheltersApi.getOne(id),
    needsApi.getAll({ limit: 100 }),
  ]);
  const shelterNeeds = needsData.data.filter((n) => n.shelterId === id);
  return <ShelterDetailClient shelter={shelter} needs={shelterNeeds} />;
}
