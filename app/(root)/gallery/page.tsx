import GalleryCard from './components/GalleryCard'

interface Memory {
  id: number
  title: string
  year: string
  image: string
}

export default function GalleryPage() {
  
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
    },
    {
      id: 7,
      title: "প্রথম আন্তর্জাতিক সেমিনার আয়োজন",
      year: "২০১৭",
      image: "/placeholder.svg"
    },
    {
      id: 8,
      title: "ছাত্র-ছাত্রীদের প্রথম স্টার্টআপ প্রদর্শনী",
      year: "২০২০",
      image: "/placeholder.svg"
    },
    {
      id: 9,
      title: "নতুন গবেষণাগার উদ্বোধন",
      year: "২০২১",
      image: "/placeholder.svg"
    },
    {
      id: 10,
      title: "প্রথম অনলাইন গ্র্যাজুয়েশন সেরেমনি",
      year: "২০২০",
      image: "/placeholder.svg"
    },
    {
      id: 11,
      title: "শিল্প-শিক্ষা সহযোগিতা চুক্তি স্বাক্ষর",
      year: "২০১৯",
      image: "/placeholder.svg"
    },
    {
      id: 12,
      title: "প্রথম আন্তঃবিশ্ববিদ্যালয় প্রযুক্তি প্রতিযোগিতা",
      year: "২০১৬",
      image: "/placeholder.svg"
    }
  ]

  return (
    <div className="min-h-screen bg-white">
      <main className="flex-grow pt-20">
        <section className="py-16 bg-gray-50">
          <div className="container mx-auto px-4">
            <h1 className="text-3xl md:text-4xl font-bold text-green-600 text-center mb-12">
               {`আমাদের স্মৃতি – বিদ্যালয়ের গ্যালারি`}
            </h1>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {memories.map((memory) => (
                <GalleryCard memory={memory} key={memory.id} />
              ))}
            </div>
          </div>
        </section>
      </main>
    </div>
  )
}

