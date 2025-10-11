import Image from "next/image"
import { Trophy, Star, ExternalLink } from "lucide-react"
import Link from "next/link"

interface Achievement {
  id: number
  studentName: string
  achievement: string
  image: string
  highestScore: string
  semesterAverage: number
  detailsLink: string
}

export function StudentAchievements() {
  const achievements: Achievement[] = [
    {
      id: 1,
      studentName: "ফারহান আহমেদ",
      achievement: "জাতীয় রোবোটিক্স প্রতিযোগিতায় প্রথম স্থান অর্জন",
      image: "/placeholder.svg",
      highestScore: "৯৮/১০০",
      semesterAverage: 3.92,
      detailsLink: `/achievements/1`,
    },
    {
      id: 2,
      studentName: "নুসরাত জাহান",
      achievement: "আন্তর্জাতিক গণিত অলিম্পিয়াডে স্বর্ণপদক অর্জন",
      image: "/placeholder.svg",
      highestScore: "৯৯/১০০",
      semesterAverage: 3.95,
      detailsLink: `/achievements/2`,
    },
    {
      id: 3,
      studentName: "রাফি হাসান",
      achievement: "দেশের সেরা উদ্ভাবনী প্রকল্প পুরস্কার লাভ",
      image: "/placeholder.svg",
      highestScore: "৯৭/১০০",
      semesterAverage: 3.88,
      detailsLink: `/achievements/3`,
    },
  ]

  return (
    <section className="py-16 bg-white dark:bg-neutral-950">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-center text-green-700 dark:text-green-400 mb-12">
          শিক্ষার্থীদের অর্জন
        </h2>
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {achievements.map((achievement) => (
            <div
              key={achievement.id}
              className="bg-gray-50 dark:bg-neutral-900 rounded-2xl border border-gray-100 dark:border-neutral-800 shadow-md hover:shadow-xl transition-all duration-300 p-6 flex flex-col text-center"
            >
              <div className="relative w-24 h-24 mx-auto mb-4">
                <Image
                  src={achievement.image}
                  alt={achievement.studentName}
                  fill
                  className="rounded-full object-cover border-4 border-green-100 dark:border-green-700"
                />
              </div>

              <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-100 mb-1">
                {achievement.studentName}
              </h3>
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
                {achievement.achievement}
              </p>

              <div className="flex items-center justify-center text-yellow-600 dark:text-yellow-400 mb-2">
                <Trophy className="w-4 h-4 mr-2" />
                <span className="text-sm font-medium">
                  সর্বোচ্চ নম্বর: {achievement.highestScore}
                </span>
              </div>

              <div className="flex items-center justify-center text-blue-600 dark:text-blue-400 mb-4">
                <Star className="w-4 h-4 mr-2" />
                <span className="text-sm font-medium">
                  সেমিস্টার গড়: {achievement.semesterAverage.toFixed(2)}
                </span>
              </div>

              <Link
                href={achievement.detailsLink}
                className="inline-flex items-center justify-center text-sm text-green-600 dark:text-green-400 hover:text-green-700 dark:hover:text-green-300 transition-colors"
              >
                বিস্তারিত দেখুন
                <ExternalLink className="w-4 h-4 ml-1" />
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
