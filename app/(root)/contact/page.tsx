import { ContactForm } from '@/components/ContactForm'
import { ContactInfo } from '@/components/ContactInfo'
import { Map } from '@/components/Map'

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <main className="flex-grow pt-20">
        <section className="py-16">
          <div className="container mx-auto px-4">
            <h1 className="text-4xl md:text-5xl font-bold text-center text-[#00bd6d] mb-12">
              যোগাযোগ করুন
            </h1>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
              <ContactForm />
              <div className="space-y-8">
                <ContactInfo />
                <Map />
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  )
}
