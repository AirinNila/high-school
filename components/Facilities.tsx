import Image from "next/image"
import { Cpu, Book, FlaskRoundIcon as Flask, Wrench } from "lucide-react"

interface Facility {
  id: number
  name: string
  description: string
  icon: React.ReactNode
  image: string
}

export function Facilities() {
  const facilities: Facility[] = [
    {
      id: 1,
      name: "কম্পিউটার ল্যাব",
      description: "আধুনিক কম্পিউটার ও সফটওয়্যার সহ সুসজ্জিত ল্যাব",
      icon: <Cpu className="w-6 h-6 text-green-600" />,
      image: "/placeholder.svg",
    },
    {
      id: 2,
      name: "লাইব্রেরি",
      description: "বিশাল বই সংগ্রহ ও ডিজিটাল লাইব্রেরি সুবিধা",
      icon: <Book className="w-6 h-6 text-green-600" />,
      image: "/placeholder.svg",
    },
    {
      id: 3,
      name: "সায়েন্স ল্যাব",
      description: "আধুনিক যন্ত্রপাতি সহ পরীক্ষা-নিরীক্ষার সুবিধা",
      icon: <Flask className="w-6 h-6 text-green-600" />,
      image: "/placeholder.svg",
    },
    {
      id: 4,
      name: "ওয়ার্কশপ",
      description: "হাতে-কলমে শিক্ষার জন্য সুসজ্জিত ওয়ার্কশপ",
      icon: <Wrench className="w-6 h-6 text-green-600" />,
      image: "/placeholder.svg",
    },
  ]

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-center text-green-700 mb-14">
          আমাদের সুবিধাসমূহ
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {facilities.map((facility) => (
            <div
              key={facility.id}
              className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 group border border-gray-100"
            >
              <div className="relative aspect-video w-full overflow-hidden">
                <Image
                  src={facility.image}
                  alt={facility.name}
                  fill
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </div>
              <div className="p-6">
                <div className="flex items-center gap-3 mb-3">
                  <div className="bg-green-100 p-2 rounded-xl">{facility.icon}</div>
                  <h3 className="text-xl font-semibold text-gray-800">
                    {facility.name}
                  </h3>
                </div>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {facility.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
