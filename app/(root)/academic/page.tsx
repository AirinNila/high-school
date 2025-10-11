'use client'

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Download, Calendar, FileText, Clock, User } from "lucide-react"
import Link from "next/link"

export default function AcademicPage() {
  const syllabusLinks = [
    { className: "চতুর্থ শ্রেণি", file: "/syllabus/class-4.pdf" },
    { className: "পঞ্চম শ্রেণি", file: "/syllabus/class-5.pdf" },
    { className: "ষষ্ঠ শ্রেণি", file: "/syllabus/class-6.pdf" },
    { className: "সপ্তম শ্রেণি", file: "/syllabus/class-7.pdf" },
    { className: "অষ্টম শ্রেণি", file: "/syllabus/class-8.pdf" },
    { className: "নবম শ্রেণি", file: "/syllabus/class-9.pdf" },
    { className: "দশম শ্রেণি", file: "/syllabus/class-10.pdf" },
  ]

  const teachers = [
    { name: "মোঃ আব্দুল খালেক রহমানী", subject: "সহীহ বুখারী, তিরমিযী " },
    { name: "মোঃ সাইফুল", subject: "বিজ্ঞান" },
    { name: "শিরিন আক্তার", subject: "ইংরেজি" },
    { name: "রোকসানা বেগম", subject: "বাংলা" },
  ]

  return (
    <main className="min-h-screen bg-white py-20 px-4 pt-32">
      <div className="max-w-5xl mx-auto space-y-12">

        <header className="text-center">
          <h1 className="text-4xl font-bold text-green-500 mb-2">একাডেমিক তথ্য</h1>
          <p className="text-gray-900 max-w-xl mx-auto">
            আমাদের স্কুলের শিক্ষাবিষয়ক তথ্যাবলী, সিলেবাস, একাডেমিক ক্যালেন্ডার এবং পরীক্ষার নিয়মাবলী এখান থেকে দেখতে পারবেন।
          </p>
        </header>

        {/* কারিকুলাম পরিচিতি */}
        <Card className="bg-white shadow-md border border-gray-200">
          <CardHeader>
            <CardTitle className="text-2xl flex items-center gap-2 text-black">
              <FileText className="w-6 h-6 text-green-600" />
              কারিকুলাম পরিচিতি
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-gray-900 leading-relaxed">
              আমাদের স্কুল জাতীয় শিক্ষাক্রম অনুসরণ করে। প্রতি শ্রেণিতে বিষয়ভিত্তিক পাঠ্যক্রম নির্ধারিত আছে যা শিক্ষার্থীদের পূর্ণাঙ্গ শিক্ষাজীবন নিশ্চিত করে।
              শিক্ষার্থীরা মৌলিক ও আধুনিক বিষয়সমূহ দক্ষতার সাথে অর্জন করে থাকে।
            </p>
          </CardContent>
        </Card>

        {/* শ্রেণিভিত্তিক সিলেবাস */}
        <Card className="bg-white shadow-md border border-gray-200">
          <CardHeader>
            <CardTitle className="text-2xl flex items-center gap-2 text-black">
              <Download className="w-6 h-6 text-green-600" />
              শ্রেণিভিত্তিক সিলেবাস
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2">
              {syllabusLinks.map(({ className, file }) => (
                <li key={className}>
                  <a
                    href={file}
                    download
                    className="flex items-center gap-3 text-green-700 hover:text-green-800 transition-colors font-semibold"
                  >
                    <Download className="w-5 h-5" />
                    {className} - সিলেবাস ডাউনলোড করুন
                  </a>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>

        {/* একাডেমিক ক্যালেন্ডার */}
        <Card className="bg-white shadow-md border border-gray-200">
          <CardHeader>
            <CardTitle className="text-2xl flex items-center gap-2 text-black">
              <Calendar className="w-6 h-6 text-green-600" />
              একাডেমিক ক্যালেন্ডার
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-gray-900 mb-4">
              আমাদের স্কুলের বার্ষিক একাডেমিক ক্যালেন্ডারে গুরুত্বপূর্ণ তারিখ যেমন ছুটি, পরীক্ষা, সাংস্কৃতিক অনুষ্ঠান ইত্যাদি অন্তর্ভুক্ত থাকে।
            </p>
            <Button
              asChild
              variant="secondary"
              className="bg-green-600 hover:bg-green-700 text-white"
            >
              <Link href="/academic/calendar.pdf" target="_blank" download>
                ক্যালেন্ডার ডাউনলোড করুন
              </Link>
            </Button>
          </CardContent>
        </Card>

        {/* পরীক্ষার নিয়ম ও মূল্যায়ন */}
        <Card className="bg-white shadow-md border border-gray-200">
          <CardHeader>
            <CardTitle className="text-2xl flex items-center gap-2 text-black">
              <FileText className="w-6 h-6 text-green-600" />
              পরীক্ষার নিয়মাবলী ও মূল্যায়ন
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-gray-900 leading-relaxed">
              স্কুলে বার্ষিক ও সেমিস্টার ভিত্তিক পরীক্ষা গ্রহণ করা হয়। মূল্যায়ন পদ্ধতিতে ফরমেটিভ ও সামেটিভ মূল্যায়ন অন্তর্ভুক্ত, যা শিক্ষার্থীর সামগ্রিক দক্ষতা পরিমাপ করে।
            </p>
          </CardContent>
        </Card>

        {/* শ্রেণির সময়সূচি */}
        <Card className="bg-white shadow-md border border-gray-200">
          <CardHeader>
            <CardTitle className="text-2xl flex items-center gap-2 text-black">
              <Clock className="w-6 h-6 text-green-600" />
              শ্রেণির সময়সূচি
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-gray-900 mb-4">
              নিচের লিংক থেকে আপনার শ্রেণির ক্লাস রুটিন ডাউনলোড করুন:
            </p>
            <ul className="space-y-2">
              {syllabusLinks.map(({ className }, idx) => (
                <li key={className}>
                  <Link
                    href={`/academic/class-routine/class-${idx + 4}.pdf`}
                    className="text-green-700 hover:text-green-800 font-semibold transition-colors"
                    target="_blank"
                  >
                    {className} - ক্লাস রুটিন ডাউনলোড
                  </Link>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>

        {/* শিক্ষক তালিকা */}
        <Card className="bg-white shadow-md border border-gray-200">
          <CardHeader>
            <CardTitle className="text-2xl flex items-center gap-2 text-black">
              <User className="w-6 h-6 text-green-600" />
              শিক্ষক তালিকা
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2 text-gray-900 font-medium">
              {teachers.map(({ name, subject }) => (
                <li key={name}>
                  {name} - {subject}
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>

        {/* ফলাফল লিংক */}
        <Card className="bg-white shadow-md border border-gray-200">
          <CardHeader>
            <CardTitle className="text-2xl flex items-center gap-2 text-black">
              <FileText className="w-6 h-6 text-green-600" />
              পরীক্ষার ফলাফল
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-gray-900 mb-4">
              পরীক্ষার ফলাফল দেখতে নিচের বাটনে ক্লিক করুন:
            </p>
            <Button
              asChild
              variant="secondary"
              className="bg-green-600 hover:bg-green-700 text-white"
            >
              <Link href="/results">ফলাফল দেখুন</Link>
            </Button>
          </CardContent>
        </Card>

      </div>
    </main>
  )
}
