import { NoticeDetail } from '@/components/NoticeDetail'
import { getNoticeById } from '@/lib/api'

export default async function NoticePage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  
  const { id } = await params
  const notice = await getNoticeById(parseInt(id))

  if (!notice) {
    return <div>Notice not found</div>
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <main className="flex-grow pt-20">
        <div className="container mx-auto px-4 py-8">
          <NoticeDetail notice={notice} />
        </div>
      </main>
    </div>
  )
}

