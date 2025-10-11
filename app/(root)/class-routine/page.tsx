'use client'

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Printer, Download } from "lucide-react"

// Types define
interface ClassRoutine {
  day: string
  classes: Array<{
    time: string
    subject: string
    teacher?: string
  }>
}

type RoutineData = {
  [className: string]: ClassRoutine[]
}

const routineData: RoutineData = {
  "Class 6": [
    {
      day: "সোমবার",
      classes: [
        { time: "৮:০০ - ৮:৪৫", subject: "বাংলা", teacher: "মোঃ রহমান" },
        { time: "৮:৫০ - ৯:৩৫", subject: "গণিত", teacher: "মিসেস সোহিনী" },
        { time: "৯:৪০ - ১০:২৫", subject: "ইংরেজি", teacher: "জনাব রহমান" },
        { time: "১০:২৫ - ১০:৪০", subject: "ব্রেক" },
        { time: "১০:৪০ - ১১:২৫", subject: "বিজ্ঞান", teacher: "মোঃ আলম" },
        { time: "১১:৩০ - ১২:১৫", subject: "ইসলাম শিক্ষা", teacher: "মোছাঃ শীলা" },
      ],
    },
    {
      day: "মঙ্গলবার",
      classes: [
        { time: "৮:০০ - ৮:৪৫", subject: "গণিত", teacher: "মিসেস সোহিনী" },
        { time: "৮:৫০ - ৯:৩৫", subject: "বাংলা", teacher: "মোঃ রহমান" },
        { time: "৯:৪০ - ১০:২৫", subject: "ইতিহাস", teacher: "জনাব আনিস" },
        { time: "১০:২৫ - ১০:৪০", subject: "ব্রেক" },
        { time: "১০:৪০ - ১১:২৫", subject: "ইংরেজি", teacher: "জনাব রহমান" },
        { time: "১১:৩০ - ১২:১৫", subject: "শারীরিক শিক্ষা", teacher: "মোঃ শাকিল" },
      ],
    },
  ],
  "Class 7": [
    {
      day: "সোমবার",
      classes: [
        { time: "৮:০০ - ৮:৪৫", subject: "ইংরেজি", teacher: "মোঃ হাসান" },
        { time: "৮:৫০ - ৯:৩৫", subject: "গণিত", teacher: "মিসেস লতা" },
        { time: "৯:৪০ - ১০:২৫", subject: "বাংলা", teacher: "জনাব মিজান" },
        { time: "১০:২৫ - ১০:৪০", subject: "ব্রেক" },
        { time: "১০:৪০ - ১১:২৫", subject: "বিজ্ঞান", teacher: "মোঃ রফিক" },
        { time: "১১:৩০ - ১২:১৫", subject: "ইসলাম শিক্ষা", teacher: "মোছাঃ সোহিনী" },
      ],
    },
    {
      day: "মঙ্গলবার",
      classes: [
        { time: "৮:০০ - ৮:৪৫", subject: "বাংলা", teacher: "জনাব মিজান" },
        { time: "৮:৫০ - ৯:৩৫", subject: "গণিত", teacher: "মিসেস লতা" },
        { time: "৯:৪০ - ১০:২৫", subject: "ইতিহাস", teacher: "জনাব আশরাফ" },
        { time: "১০:২৫ - ১০:৪০", subject: "ব্রেক" },
        { time: "১০:৪০ - ১১:২৫", subject: "ইংরেজি", teacher: "মোঃ হাসান" },
        { time: "১১:৩০ - ১২:১৫", subject: "শারীরিক শিক্ষা", teacher: "মোছাঃ সোহিনী" },
      ],
    },
  ],
}

export default function ClassRoutinePage() {
  const classNames = Object.keys(routineData)
  const [selectedClass, setSelectedClass] = useState<string>(classNames[0])

  const handleClassChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setSelectedClass(e.target.value)
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 pt-32">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl font-extrabold text-green-900 mb-8 text-center">ক্লাস রুটিন</h1>

        {/* Stylish select UI */}
        <div className="mb-8 flex justify-center">
          <label htmlFor="classSelect" className="sr-only">ক্লাস নির্বাচন করুন</label>
          <div className="relative inline-block w-64">
            <select
              id="classSelect"
              value={selectedClass}
              onChange={handleClassChange}
              className="
                w-full
                appearance-none
                rounded-lg
                border
                border-gray-300
                bg-white
                py-3
                px-4
                pr-10
                text-gray-900
                shadow-md
                hover:shadow-lg
                focus:border-green-600
                focus:outline-none
                focus:ring-4
                focus:ring-green-300
                transition
                duration-200
                ease-in-out
              "
            >
              {classNames.map((cls) => (
                <option key={cls} value={cls}>
                  {cls}
                </option>
              ))}
            </select>
            {/* Dropdown arrow */}
            <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-400">
              <svg
                className="h-5 w-5"
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 20 20"
                fill="currentColor"
                aria-hidden="true"
              >
                <path
                  fillRule="evenodd"
                  d="M5.23 7.21a.75.75 0 011.06.02L10 10.94l3.71-3.71a.75.75 0 111.06 1.06l-4.24 4.24a.75.75 0 01-1.06 0L5.25 8.27a.75.75 0 01-.02-1.06z"
                  clipRule="evenodd"
                />
              </svg>
            </div>
          </div>
        </div>

        {/* Routine Cards */}
        {routineData[selectedClass].map(({ day, classes }: ClassRoutine) => (
          <Card
            key={day}
            className="shadow-lg rounded-lg bg-white overflow-hidden border border-green-300 mb-8"
          >
            <CardHeader className="bg-green-700 rounded-t-lg flex justify-between items-center px-6 py-3">
              <CardTitle className="text-white text-xl font-semibold">{day}</CardTitle>
              <div className="space-x-3 flex">
                <button
                  className="flex items-center space-x-1 bg-green-600 hover:bg-green-700 text-white text-sm py-1.5 px-4 rounded-md transition"
                  aria-label={`Print routine for ${day}`}
                >
                  <Printer className="w-5 h-5" />
                  <span>প্রিন্ট</span>
                </button>
                <button
                  className="flex items-center space-x-1 bg-blue-600 hover:bg-blue-700 text-white text-sm py-1.5 px-4 rounded-md transition"
                  aria-label={`Download routine for ${day}`}
                >
                  <Download className="w-5 h-5" />
                  <span>ডাউনলোড</span>
                </button>
              </div>
            </CardHeader>
            <CardContent className="bg-green-50 px-6 py-4">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-green-300">
                    <th className="py-3 px-5 border border-green-400 text-green-900 font-semibold">সময়</th>
                    <th className="py-3 px-5 border border-green-400 text-green-900 font-semibold">বিষয়</th>
                    <th className="py-3 px-5 border border-green-400 text-green-900 font-semibold">শিক্ষক</th>
                  </tr>
                </thead>
                <tbody>
                  {classes.map(({ time, subject, teacher }, index) => (
                    <tr
                      key={index}
                      className={index % 2 === 0 ? "bg-white" : "bg-green-100"}
                    >
                      <td className="py-3 px-5 border border-green-400 font-medium text-green-900">{time}</td>
                      <td className="py-3 px-5 border border-green-400 text-green-900">{subject}</td>
                      <td className="py-3 px-5 border border-green-400 text-green-900">{teacher || "-"}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
