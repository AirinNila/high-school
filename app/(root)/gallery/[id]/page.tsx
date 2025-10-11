import MemoryDetailPageClient from './MemoryDetailPageClient'

export default async function MemoryDetailPage({ params, }: { params: Promise<{ id: number }> }) {
  const { id } = await params
  return <MemoryDetailPageClient id={id} />
}
