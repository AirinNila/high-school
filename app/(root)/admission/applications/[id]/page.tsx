import { ApplicationDetails } from '@/components/ApplicationDetails'

export default async function ApplicationDetailsPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  return (
    <main className="flex-grow pt-20">
      <section className="py-16">
        <div className="container mx-auto px-4">
          <h1 className="text-3xl md:text-4xl font-bold text-green-600 text-center mb-12">
            আবেদন বিস্তারিত
          </h1>
          <div className="max-w-4xl mx-auto">
            <ApplicationDetails id={id} />
          </div>
        </div>
      </section>
    </main>
  )
}

