"use client"

import { Button } from "@/components/ui/button"
import { Play } from "lucide-react"
import { useState } from "react"
import { Dialog, DialogContent } from "@/components/ui/dialog"

export function About() {
  const [isVideoOpen, setIsVideoOpen] = useState(false)
  const departments = [
    ["ডুয়েল পদ্ধতি", "কলেজ পর্যায়ের পরিবেশ"],
    ["ভর্তির হল", "মেকানিক্যাল বিভাগ"],
    ["ডুয়েল পদ্ধতি ক্রেডিট অর্জন", "টেক্সটাইল ক্রেডিট প্রোগ্রাম"],
  ]

  return (
    <>
      <section className="py-16 pt-32 bg-white" id="about">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-2xl md:text-3xl font-bold text-green-600 mb-2">
              শংকরবাটী হেফজুল উলুম ফায়েজা খানম কামিল মাদ্রাসা
            </h2>
            <h3 className="text-xl md:text-2xl text-gray-800 mb-2">
              আপনাদের আমাদের বিদ্যালয়ে স্বাগতম
            </h3>
            <p className="text-gray-600">
              আমাদের প্রতিষ্ঠানের পরিচিতি এবং শিক্ষার মান সম্পর্কে জানুন
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 items-start max-w-5xl mx-auto">
            {/* ভিডিও সেকশন */}
            <div className="aspect-video bg-[url(/images/school-image-1.webp)] rounded-lg overflow-hidden relative group">
              <div className="absolute inset-0 flex items-center justify-center">
                <Button
                  size="icon"
                  className="w-16 h-16 rounded-full bg-white hover:bg-white/90 transition-all"
                  onClick={() => setIsVideoOpen(false)}
                >
                  <Play className="h-8 w-8 text-gray-800" fill="currentColor" />
                </Button>
              </div>
            </div>

            {/* কন্টেন্ট সেকশন */}
            <div className="space-y-6">
              <h4 className="text-xl font-semibold text-gray-800">
                আমাদের সম্পর্কে
              </h4>
              <p className="text-gray-600 leading-relaxed">
                শংকরবাটী হেফজুল উলুম ফায়েজা খানম কামিল মাদ্রাসা এ আমরা মানসম্মত শিক্ষা প্রদানে প্রতিশ্রুতিবদ্ধ। শিক্ষার্থীদের সার্বিক উন্নয়ন এবং সুশৃঙ্খল পরিবেশ গড়ে তোলায় আমরা সব সময় এগিয়ে আছি। এখানে প্রতিটি ছাত্র ও ছাত্রী তাদের স্বপ্ন পূরণের সুযোগ পায়।
              </p>
              <div className="grid grid-cols-2 gap-8">
                {departments.map((column, colIndex) => (
                  <div key={colIndex}>
                    {column.map((dept, index) => (
                      <div key={index} className="flex items-center space-x-2 mb-3">
                        <span className="text-gray-600">•</span>
                        <span className="text-gray-600">{dept}</span>
                      </div>
                    ))}
                  </div>
                ))}
              </div>

              {/* Learn More Button */}
              <div>
                <a
                  href="https://www.facebook.com/profile.php?id=100063613943809"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Button className="bg-green-600 hover:bg-green-700 text-white">
                    Learn More
                  </Button>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Dialog open={isVideoOpen} onOpenChange={setIsVideoOpen}>
        <DialogContent className="max-w-6xl lg:min-w-[60%] w-full">
          <div className="aspect-video w-full">
            <iframe
              src="https://www.youtube.com/embed/xGSCIk2yWa4?si=ggUPp0TqMMK5bXsN"
              title="YouTube video player"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
              className="w-full h-full"
            ></iframe>
          </div>
        </DialogContent>
      </Dialog>


    </>
  )
}
