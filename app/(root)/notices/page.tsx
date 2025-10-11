import { Notices } from '@/components/Notices'

export default function AllNoticesPage() {
  return (
    <div className="min-h-screen bg-white">
      <main className="flex-grow pt-16">
        <section className="py-16 bg-gray-100">
          <div className="container mx-auto px-4">
            <h1 className="text-3xl md:text-4xl font-bold text-green-600 text-center mt-12">
              সকল নোটিশ
            </h1>
            <Notices showAll={true} />
          </div>
        </section>
      </main>
    </div>
  )
}
