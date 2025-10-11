import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Bell, Calendar, GraduationCap, FileText } from "lucide-react"

interface Notice {
  id: number
  title: string
  date: string
  thumbnail: string
  category: string
}

interface NoticesProps {
  showAll?: boolean
}

const getNoticeIcon = (category: string) => {
  switch (category.toLowerCase()) {
    case "academic":
      return <GraduationCap className="w-6 h-6 text-blue-500" />
    case "event":
      return <Calendar className="w-6 h-6 text-green-500" />
    case "exam":
      return <FileText className="w-6 h-6 text-red-500" />
    default:
      return <Bell className="w-6 h-6 text-yellow-500" />
  }
}

export function Notices({ showAll = false }: NoticesProps) {
  const notices: Notice[] = [
    {
      id: 1,
      title: "২০২৫ শিক্ষাবর্ষের ভর্তি পরীক্ষার ফলাফল প্রকাশ",
      date: "১৫-০৬-২০২৪",
      thumbnail: "/placeholder.svg",
      category: "exam",
    },
    {
      id: 2,
      title: "গ্রীষ্মকালীন ছুটির নোটিশ: ১৫ জুলাই থেকে ৩০ জুলাই পর্যন্ত",
      date: "০১-০৭-২০২৪",
      thumbnail: "/placeholder.svg",
      category: "event",
    },
    {
      id: 3,
      title: "ডিপ্লোমা ইন ইঞ্জিনিয়ারিং এর নতুন কোর্স: আর্টিফিশিয়াল ইন্টেলিজেন্স এন্ড মেশিন লার্নিং",
      date: "১০-০৭-২০২৪",
      thumbnail: "/placeholder.svg",
      category: "academic",
    },
    {
      id: 4,
      title: "জাতীয় বিজ্ঞান ও প্রযুক্তি মেলায় আমাদের অংশগ্রহণ",
      date: "১২-০৭-২০২৪",
      thumbnail: "/placeholder.svg",
      category: "event",
    },
    {
      id: 5,
      title: "নতুন ল্যাবরেটরি উদ্বোধন: আধুনিক প্রযুক্তির সাথে পরিচয়",
      date: "২০-০৭-২০২৪",
      thumbnail: "/placeholder.svg",
      category: "academic",
    },
    {
      id: 6,
      title: "আন্তর্জাতিক সেমিনার: ভবিষ্যতের প্রযুক্তি ও কর্মসংস্থান",
      date: "০৫-০৮-২০২৪",
      thumbnail: "/placeholder.svg",
      category: "event",
    },
    {
      id: 7,
      title: "শিল্প-শিক্ষা সহযোগিতা: শিক্ষার্থীদের ইন্টার্নশিপ কর্মসূচি",
      date: "১৫-০৮-২০২৪",
      thumbnail: "/placeholder.svg",
      category: "academic",
    },
    {
      id: 8,
      title: "বার্ষিক ক্রীড়া প্রতিযোগিতা: আগামী মাসে অনুষ্ঠিতব্য",
      date: "০১-০৯-২০২৪",
      thumbnail: "/placeholder.svg",
      category: "event",
    },
  ]

  const displayedNotices = showAll ? notices : notices.slice(0, 4)

  return (
    <section
      className={`py-16 ${showAll ? "" : "bg-gradient-to-b from-gray-900 via-gray-800 to-gray-900"
        }`}
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {!showAll && (
          <h2 className="text-3xl font-bold text-green-400 text-center mb-10">
            সাম্প্রতিক নোটিশ
          </h2>
        )}

        <div className="space-y-4">
          {displayedNotices.map((notice) => (
            <div
              key={notice.id}
              className="bg-white rounded-xl shadow-sm hover:shadow-md p-5 flex items-start gap-4 transition-all"
            >
              <div className="shrink-0">{getNoticeIcon(notice.category)}</div>
              <div className="flex-grow">
                <p className="text-sm text-gray-500 mb-1">📅 {notice.date}</p>
                <p className="text-gray-800 font-medium leading-snug">{notice.title}</p>
              </div>
              <Link href={`/notice/${notice.id}`}>
                <Button variant="link" className="text-green-600 hover:text-green-700">
                  বিস্তারিত
                </Button>
              </Link>
            </div>
          ))}
        </div>

        {!showAll && (
          <div className="text-center mt-10">
            <Link href="/notices">
              <Button className="bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded-md shadow-md">
                সকল নোটিশ
              </Button>
            </Link>
          </div>
        )}
      </div>
    </section>
  )
}
