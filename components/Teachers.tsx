'use client'

import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Share2, Facebook, Twitter, Linkedin } from 'lucide-react'
import { useState, useEffect } from 'react'

interface Teacher {
  id: number
  name: string
  designation: string
  image: string
  salary: number
}

interface TeachersProps {
  showAll?: boolean
}

export function Teachers({ showAll = false }: TeachersProps) {
  const [activeShareId, setActiveShareId] = useState<number | null>(null)

  const teachers: Teacher[] = [
    {
      id: 1,
      name: "মোঃ আব্দুল খালেক রহমানী ",
      designation: "অধ্যক্ষ",
      image: "/images/profile.jpg",
      salary: 50000
    },
    {
      id: 2,
      name: "মোঃ আব্দুল গফুর ",
      designation: "মুহাদ্দিস ",
      image: "/images/profile.jpg",
      salary: 55000
    },
    {
      id: 3,
      name: "মোঃ আবুজার গিফারী ",
      designation: "কুরআন , আরবি ২য় পত্র শিক্ষক ",
      image: "/images/profile.jpg",
      salary: 52000
    },
    {
      id: 4,
      name: "মোঃ তরিকুল ইসলাম",
      designation: "ইংরেজি শিক্ষক",
      image: "/images/profile.jpg",
      salary: 53000
    },
  ]

  const displayedTeachers = showAll ? teachers : teachers.slice(0, 4)

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (activeShareId !== null && !(event.target as Element).closest('.share-button')) {
        setActiveShareId(null)
      }
    }

    document.addEventListener('click', handleClickOutside)
    return () => document.removeEventListener('click', handleClickOutside)
  }, [activeShareId])

  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4">
        {!showAll && (
          <div className="max-w-xl mx-auto text-center mb-12">
            <h2 className="text-2xl md:text-3xl font-bold text-green-600 mb-4">
              আমাদের শিক্ষকবৃন্দ
            </h2>
            <h3 className="text-xl md:text-2xl text-gray-800 mb-6">
            শংকরবাটী হেফজুল উলুম ফায়েজা খানম কামিল মাদ্রাসার অভিজ্ঞ শিক্ষকগণ
            </h3>
            <Link href="/teachers">
              <Button className="bg-green-600 hover:bg-green-700 text-white px-8">
                সকল শিক্ষক দেখুন
              </Button>
            </Link>
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
          {displayedTeachers.map((teacher) => (
            <div
              key={teacher.id}
              className="group relative rounded-lg overflow-hidden bg-white shadow-md hover:shadow-xl transition-shadow"
            >
              <div className="aspect-[3/4] relative">
                <Image
                  src={teacher.image}
                  alt={teacher.name}
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>

              <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/80 to-transparent text-white">
                <h4 className="font-medium text-lg">{teacher.name}</h4>
                <p className="text-sm text-gray-200">{teacher.designation}</p>
                <Link
                  href={`/teachers/${teacher.id}`}
                  className="text-sm text-green-400 hover:text-green-300 mt-1 inline-block"
                >
                  বিস্তারিত দেখুন
                </Link>
              </div>

              {/* Share Button */}
              <div className="absolute top-3 right-3">
                <div className="relative">
                  <button
                    className="bg-white/90 backdrop-blur-sm p-1.5 rounded-full share-button"
                    onClick={() =>
                      setActiveShareId(activeShareId === teacher.id ? null : teacher.id)
                    }
                    aria-label="Share"
                  >
                    <Share2 className="w-5 h-5 text-green-600" />
                  </button>

                  {activeShareId === teacher.id && (
                    <div className="absolute right-0 mt-2 w-32 bg-white rounded-md shadow-lg z-10">
                      <div className="py-1">
                        <a href="#" className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">
                          <Facebook className="w-4 h-4 mr-2" /> Facebook
                        </a>
                        <a href="#" className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">
                          <Twitter className="w-4 h-4 mr-2" /> Twitter
                        </a>
                        <a href="#" className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">
                          <Linkedin className="w-4 h-4 mr-2" /> LinkedIn
                        </a>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
