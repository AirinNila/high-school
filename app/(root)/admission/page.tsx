import { AdmissionProcess } from '@/components/AdmissionProcess'
import { AdmissionRequirements } from '@/components/AdmissionRequirements'
import { ApplicationForm } from '@/components/ApplicationForm'


export default function AdmissionPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <main className="flex-grow pt-20">
        <section className="py-16">
          <div className="container mx-auto px-4">
            <h1 className="text-3xl md:text-4xl font-bold text-green-600 text-center mb-12">
              ভর্তি প্রক্রিয়া
            </h1>
            <div className="max-w-4xl mx-auto space-y-12">
              <p className="text-gray-700 text-lg mb-8 text-center">
                আমাদের বিদ্যালয়ে ভর্তি হতে আগ্রহীদের জন্য স্বাগতম। এখানে ভর্তি প্রক্রিয়া সম্পর্কে বিস্তারিত জানুন এবং শিক্ষাজীবনের সফলতা শুরু করুন।
              </p>
              <AdmissionProcess />
              <AdmissionRequirements />
              <ApplicationForm />
              {/* <TeacherView /> */}
            </div>
          </div>
        </section>
      </main>
    </div>
  )
}
