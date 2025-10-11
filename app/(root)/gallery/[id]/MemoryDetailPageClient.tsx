'use client'

import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowLeft, Play } from 'lucide-react'
import Lightbox from 'yet-another-react-lightbox'
import 'yet-another-react-lightbox/styles.css'
import VideoPlayer from '@/components/others/VideoPlayer'

interface Video {
  url: string
  title: string
  thumbnail: string
}

interface Memory {
  id: number
  title: string
  year: string
  description: string
  images: string[]
  videos: Video[]
}

// Mock memory data (replace with DB/API call later)
const getMemoryDetails = (id: number): Memory | undefined => {
  return [
    {
      id: 1,
      title: "প্রথম ব্যাচের গ্র্যাজুয়েশন",
      year: "২০০৫",
      description: "২০০৫ সালে আমাদের প্রথম ব্যাচের গ্র্যাজুয়েশন অনুষ্ঠিত হয়। এটি ছিল আমাদের ইনস্টিটিউটের জন্য একটি ঐতিহাসিক মুহূর্ত।",
      images: ["/placeholder.svg", "/placeholder.svg", "/placeholder.svg"],
      videos: [
        { url: "/placeholder-video.mp4", title: "গ্র্যাজুয়েশন সেরেমনি", thumbnail: "/placeholder.svg" },
        { url: "https://www.youtube.com/watch?v=dQw4w9WgXcQ", title: "ক্যাম্পাস টুর", thumbnail: "/placeholder.svg" },
        { url: "/placeholder-video3.mp4", title: "স্টুডেন্ট ইন্টারভিউ", thumbnail: "/placeholder.svg" }
      ]
    }
  ].find(m => m.id === id)
}

export default function MemoryDetailPageClient({ id }: { id: number }) {
  const memory = getMemoryDetails(id)

  const [currentVideoIndex, setCurrentVideoIndex] = useState(0)
  const [isLightboxOpen, setIsLightboxOpen] = useState(false)
  const [lightboxIndex, setLightboxIndex] = useState(0)

  if (!memory) {
    return (
      <main className="min-h-screen flex items-center justify-center">
        <p className="text-red-600 text-xl">মেমোরি পাওয়া যায়নি</p>
      </main>
    )
  }

  const openLightbox = (index: number) => {
    setLightboxIndex(index)
    setIsLightboxOpen(true)
  }

  return (
    <main className="flex-grow pt-20 bg-white min-h-screen">
      <div className="container mx-auto px-4 py-8 max-w-6xl">
        <Link href="/gallery" className="inline-flex items-center text-green-600 hover:text-green-700 mb-6">
          <ArrowLeft className="mr-2 h-5 w-5" />
          গ্যালারিতে ফিরে যান
        </Link>

        <h1 className="text-3xl md:text-4xl font-bold text-green-600 mb-2">{memory.title}</h1>
        <p className="text-lg text-gray-600 mb-8">{memory.year}</p>

        <section className="mb-12">
          <h2 className="text-2xl font-semibold mb-4">বিবরণ</h2>
          <p className="text-gray-700 leading-relaxed whitespace-pre-line">{memory.description}</p>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-semibold mb-4">ছবি</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {memory.images.map((image, index) => (
              <div
                key={index}
                className="aspect-video relative cursor-pointer rounded-lg overflow-hidden shadow hover:shadow-lg transition"
                onClick={() => openLightbox(index)}
              >
                <Image
                  src={image}
                  alt={`${memory.title} - Image ${index + 1}`}
                  fill
                  className="object-cover rounded-lg"
                  priority={index === 0}
                />
              </div>
            ))}
          </div>
        </section>

        {memory.videos.length > 0 && (
          <section>
            <h2 className="text-2xl font-semibold mb-6">ভিডিও</h2>
            <div className="flex flex-col md:flex-row gap-6">
              <div className="md:w-2/3 aspect-video rounded-lg overflow-hidden shadow">
                <VideoPlayer
                  url={memory.videos[currentVideoIndex].url}
                  title={memory.videos[currentVideoIndex].title}
                />
                <h3 className="text-lg font-semibold mt-3 text-gray-800">
                  {memory.videos[currentVideoIndex].title}
                </h3>
              </div>

              <div className="md:w-1/3 bg-gray-50 rounded-lg p-4 shadow-inner">
                <h3 className="text-lg font-semibold mb-3">প্লেলিস্ট</h3>
                <div className="space-y-3 max-h-[400px] overflow-y-auto">
                  {memory.videos.map((video, index) => (
                    <div
                      key={index}
                      className={`flex items-center gap-3 p-3 rounded-md cursor-pointer transition ${
                        index === currentVideoIndex
                          ? 'bg-green-100 border border-green-400'
                          : 'hover:bg-gray-100'
                      }`}
                      onClick={() => setCurrentVideoIndex(index)}
                    >
                      <div className="relative w-24 h-14 flex-shrink-0 rounded overflow-hidden shadow-sm">
                        <Image
                          src={video.thumbnail}
                          alt={video.title}
                          fill
                          className="object-cover"
                        />
                        <div className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-25">
                          <Play className="w-6 h-6 text-white" />
                        </div>
                      </div>
                      <p className="text-sm text-gray-700">{video.title}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>
        )}
      </div>

      <Lightbox
        open={isLightboxOpen}
        close={() => setIsLightboxOpen(false)}
        slides={memory.images.map(src => ({ src }))}
        index={lightboxIndex}
      />
    </main>
  )
}
