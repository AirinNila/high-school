import { Teachers } from '@/components/Teachers'

export default function AllTeachersPage() {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <main className="flex-grow pt-16">
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <h1 className="text-3xl md:text-4xl font-bold text-green-600 text-center mb-12">
              সকল প্রশিক্ষক
            </h1>
            <Teachers showAll={true} />
          </div>
        </section>
      </main>
    </div>
  )
}

