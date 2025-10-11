import Image from 'next/image'
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

const activities = [
  {
    title: "ক্লাব এবং সোসাইটি",
    description: "বিভিন্ন ক্লাব এবং সোসাইটিতে যোগ দিয়ে আপনার প্রতিভা বিকশিত করুন",
    image: "/placeholder.svg",
    tags: ["রোবোটিক্স ক্লাব", "ডিবেটিং সোসাইটি", "কালচারাল ক্লাব"]
  },
  {
    title: "খেলাধুলা",
    description: "আমাদের আধুনিক খেলার মাঠে বিভিন্ন ক্রীড়া কার্যক্রমে অংশ নিন",
    image: "/placeholder.svg",
    tags: ["ফুটবল", "ক্রিকেট", "ব্যাডমিন্টন"]
  },
  {
    title: "সাংস্কৃতিক অনুষ্ঠান",
    description: "বছরব্যাপী বিভিন্ন সাংস্কৃতিক অনুষ্ঠানে আপনার প্রতিভা প্রদর্শন করুন",
    image: "/placeholder.svg",
    tags: ["বর্ষবরণ", "বিজয় দিবস", "ভাষা দিবস"]
  }
]

export function CampusLife() {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-6 max-w-8xl">
        <h2 className="text-3xl md:text-4xl font-extrabold text-center text-green-600 mb-16 tracking-wide">
          ক্যাম্পাস জীবন
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
          {activities.map((activity, index) => (
            <Card
              key={index}
              className="bg-gray-50 rounded-3xl shadow-md hover:shadow-lg hover:scale-[1.03] transition-transform duration-300 ease-in-out overflow-hidden border-green-300"
            >
              <div className="aspect-video relative rounded-t-3xl overflow-hidden">
                <Image
                  src={activity.image}
                  alt={activity.title}
                  fill
                  className="object-cover"
                  priority={index === 0}  // prioritize first image for performance
                />
              </div>
              <CardContent className="p-8">
                <h3 className="text-2xl font-semibold text-gray-900 mb-3 leading-tight">
                  {activity.title}
                </h3>
                <p className="text-gray-600 text-base mb-6 leading-relaxed">
                  {activity.description}
                </p>
                <div className="flex flex-wrap gap-3">
                  {activity.tags.map((tag, tagIndex) => (
                    <Badge
                      key={tagIndex}
                      variant="secondary"
                      className="text-sm px-4 py-1 rounded-full bg-green-100 text-green-700 hover:bg-green-200 transition-colors duration-200"
                    >
                      {tag}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
