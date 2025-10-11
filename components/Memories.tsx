import Image from 'next/image'
import Link from 'next/link'
import { Button } from "@/components/ui/button"

interface Memory {
  id: number
  title: string
  year: string
  image: string
}

export function Memories() {
  const memories: Memory[] = [
    {
      id: 1,
      title: "প্রথম ব্যাচের গ্র্যাজুয়েশন",
      year: "২০০৫",
      image: "/placeholder.svg"
    },
    {
      id: 2,
      title: "জাতীয় বিজ্ঞান ও প্রযুক্তি মেলায় প্রথম পুরস্কার",
      year: "২০১০",
      image: "/placeholder.svg"
    },
    {
      id: 3,
      title: "নতুন ক্যাম্পাস উদ্বোধন",
      year: "২০১৫",
      image: "/placeholder.svg"
    },
    {
      id: 4,
      title: "আন্তর্জাতিক রোবোটিক্স প্রতিযোগিতায় অংশগ্রহণ",
      year: "২০১৮",
      image: "/placeholder.svg"
    },
    {
      id: 5,
      title: "প্রতিষ্ঠানের রজত জয়ন্তী উদযাপন",
      year: "২০২২",
      image: "/placeholder.svg"
    },
    {
      id: 6,
      title: "ডিজিটাল লাইব্রেরি চালুকরণ",
      year: "২০২৩",
      image: "/placeholder.svg"
    }
  ]

  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4 max-w-7xl">
        <h2 className="text-3xl font-bold text-green-600 text-center mb-12">
          আমাদের স্মৃতি
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
          {memories.map((memory) => (
            <Link
              key={memory.id}
              href={`/gallery/${memory.id}`}
              className="block rounded-lg border border-gray-200 shadow-sm overflow-hidden transition-transform hover:shadow-lg hover:scale-[1.03] focus:outline-none focus:ring-2 focus:ring-green-500"
            >
              <div className="aspect-video relative">
                <Image
                  src={memory.image}
                  alt={memory.title}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  priority={memory.id === 1}
                />
              </div>
              <div className="p-6 bg-white">
                <h3 className="text-xl font-semibold mb-1 text-gray-900">{memory.title}</h3>
                <p className="text-sm text-gray-500">{memory.year}</p>
              </div>
            </Link>
          ))}
        </div>
        <div className="text-center mt-16">
          <Link href="/gallery">
            <Button className="bg-green-600 hover:bg-green-700 text-white px-10 py-3 rounded-md shadow-md transition-colors">
              সকল স্মৃতি দেখুন
            </Button>
          </Link>
        </div>
      </div>
    </section>
  )
}
