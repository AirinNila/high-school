"use client"
import Image from 'next/image'
import { Quote, ChevronLeft, ChevronRight } from 'lucide-react'
import Slider from 'react-slick'
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { useState, useRef } from 'react'
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"

interface Testimonial {
  id: number
  name: string
  role: string
  quote: string
  image: string
}

export function Testimonials() {
  const [selectedTestimonial, setSelectedTestimonial] = useState<Testimonial | null>(null)
  const testimonials: Testimonial[] = [
    {
      id: 1,
      name: "রাফিউল ইসলাম",
      role: "সাবেক ছাত্র, কম্পিউটার সায়েন্স",
      quote: "বাংলাদেশ পলিটেকনিক ইন্সটিটিউটে আমার শিক্ষা জীবন ছিল অসাধারণ। এখানকার প্রযুক্তিগত জ্ঞান ও ব্যবহারিক শিক্ষা আমাকে আজ সফল সফটওয়্যার ইঞ্জিনিয়ার হতে সাহায্য করেছে।",
      image: "/placeholder.svg"
    },
    {
      id: 2,
      name: "নাসরিন আক্তার",
      role: "বর্তমান ছাত্রী, ইলেকট্রিক্যাল",
      quote: "এই প্রতিষ্ঠানের শিক্ষকদের যত্ন ও নিষ্ঠা দেখে আমি মুগ্ধ। তাদের কাছ থেকে শুধু বইয়ের জ্ঞান নয়, জীবনের মূল্যবান শিক্ষাও পেয়েছি।",
      image: "/placeholder.svg"
    },
    {
      id: 3,
      name: "আরিফুল হক",
      role: "সাবেক ছাত্র, মেকানিক্যাল",
      quote: "বাংলাদেশ পলিটেকনিক ইন্সটিটিউটের ল্যাব ও ওয়ার্কশপ সুবিধা অতুলনীয়। এখানে শেখা দক্ষতা আমাকে আমার কর্মজীবনে প্রতিনিয়ত সাহায্য করছে।",
      image: "/placeholder.svg"
    },
    {
      id: 4,
      name: "সাবরিনা হোসেন",
      role: "সাবেক ছাত্রী, আর্কিটেকচার",
      quote: "এই প্রতিষ্ঠানে শিক্ষা নেওয়ার সুযোগ পেয়ে আমি গর্বিত। এখানকার শিক্ষকদের মার্গদর্শন ও সহপাঠীদের সহযোগিতা আমাকে একজন দক্ষ আর্কিটেক্ট হিসেবে গড়ে তুলতে সাহায্য করেছে।",
      image: "/placeholder.svg"
    },
    {
      id: 5,
      name: "তানভীর আহমেদ",
      role: "বর্তমান ছাত্র, সিভিল",
      quote: "বাংলাদেশ পলিটেকনিক ইন্সটিটিউটের প্রযুক্তিগত সুবিধা ও শিক্ষার মান দেশের অন্যান্য প্রতিষ্ঠানের তুলনায় অনেক এগিয়ে। এখানে পড়াশোনা করে আমি নিজেকে ভবিষ্যতের জন্য প্রস্তুত করছি।",
      image: "/placeholder.svg"
    }
  ]

  const settings = {
    infinite: true,
    speed: 500,
    slidesToShow: 3,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 5000,
    pauseOnHover: true,
    arrows: false,
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 1,
        }
      },
      {
        breakpoint: 600,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1
        }
      }
    ]
  };

  const sliderRef = useRef<Slider>(null);

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-6 relative max-w-7xl">
        <h2 className="text-3xl font-extrabold text-green-600 text-center mb-16 tracking-wide">
          আমাদের ছাত্র-ছাত্রীদের মতামত
        </h2>

        <div className="absolute right-6 top-0 flex space-x-3 z-20">
          <button
            aria-label="Previous"
            className="p-3 rounded-full bg-green-600 hover:bg-green-700 transition-colors shadow-md text-white focus:outline-none focus:ring-2 focus:ring-green-500"
            onClick={() => sliderRef.current?.slickPrev()}
          >
            <ChevronLeft size={24} />
          </button>
          <button
            aria-label="Next"
            className="p-3 rounded-full bg-green-600 hover:bg-green-700 transition-colors shadow-md text-white focus:outline-none focus:ring-2 focus:ring-green-500"
            onClick={() => sliderRef.current?.slickNext()}
          >
            <ChevronRight size={24} />
          </button>
        </div>

        <Slider ref={sliderRef} {...settings} className="testimonial-slider">
          {testimonials.map((testimonial) => (
            <div key={testimonial.id} className="px-4">
              <div className="bg-gray-50 rounded-2xl shadow-lg p-8 flex flex-col h-full transition-transform hover:scale-[1.025] hover:shadow-2xl duration-300 cursor-pointer">
                <div className="flex items-center mb-6">
                  <div className="relative w-20 h-20 mr-5 rounded-full overflow-hidden ring-2 ring-green-300">
                    <Image
                      src={testimonial.image}
                      alt={testimonial.name}
                      fill
                      className="object-cover"
                      priority={testimonial.id === 1} // prioritize first image for better UX
                    />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900">{testimonial.name}</h3>
                    <p className="text-sm text-gray-600">{testimonial.role}</p>
                  </div>
                </div>
                <Quote className="w-10 h-10 text-green-400 mb-4" />
                <p
                  className="text-gray-700 italic line-clamp-3"
                  onClick={() => setSelectedTestimonial(testimonial)}
                  title="Click to read full testimonial"
                >
                  {testimonial.quote}
                </p>
              </div>
            </div>
          ))}
        </Slider>
      </div>

      <Dialog open={!!selectedTestimonial} onOpenChange={() => setSelectedTestimonial(null)}>
        <DialogContent className="sm:max-w-md bg-white">
          <button
            aria-label="Close"
            onClick={() => setSelectedTestimonial(null)}
            className="absolute top-4 right-4 text-gray-700 hover:text-gray-900 focus:outline-none"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-6 w-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
          <DialogHeader>
            <DialogTitle className="text-center text-lg font-semibold text-gray-900">
              {selectedTestimonial?.name}
            </DialogTitle>
          </DialogHeader>
          <div className="mt-4 px-6">
            <p className="text-gray-800 italic whitespace-pre-line">{selectedTestimonial?.quote}</p>
          </div>
        </DialogContent>
      </Dialog>

    </section>
  )
}
