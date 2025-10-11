import { CalendarDays } from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"

interface Event {
  id: number
  title: string
  date: string
  time: string
}

export function UpcomingEvents() {
  const events: Event[] = [
    {
      id: 1,
      title: "ক্যারিয়ার ফেয়ার ২০২৪",
      date: "১৫ সেপ্টেম্বর, ২০২৪",
      time: "সকাল ১০:০০ টা",
    },
    {
      id: 2,
      title: "রোবোটিক্স ওয়ার্কশপ",
      date: "২২ সেপ্টেম্বর, ২০২৪",
      time: "দুপুর ২:০০ টা",
    },
    {
      id: 3,
      title: "আন্তঃবিভাগ প্রযুক্তি প্রতিযোগিতা",
      date: "১ অক্টোবর, ২০২৪",
      time: "সকাল ৯:০০ টা",
    },
  ]

  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-center text-green-700 mb-12">
          আসন্ন ইভেন্টসমূহ
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {events.map((event) => (
            <div
              key={event.id}
              className="bg-white rounded-2xl shadow hover:shadow-lg transition-all p-6 flex flex-col justify-between border border-gray-100"
            >
              <div className="mb-4">
                <div className="flex items-center text-green-600 mb-2">
                  <CalendarDays className="w-5 h-5 mr-2" />
                  <span className="text-sm font-medium">{event.date}</span>
                </div>
                <h3 className="text-xl font-semibold text-gray-800 mb-1">
                  {event.title}
                </h3>
                <p className="text-sm text-gray-600">⏰ সময়: {event.time}</p>
              </div>
              <Link href={`/events/${event.id}`} className="mt-6">
                <Button className="w-full bg-green-600 hover:bg-green-700 text-white text-sm font-medium rounded-xl">
                  বিস্তারিত দেখুন
                </Button>
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
